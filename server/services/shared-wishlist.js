import mongoose from 'mongoose';

import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import Collection from '../models/Collection.js';
import User from '../models/User.js';
import Wish from '../models/Wish.js';
import WishReservation from '../models/WishReservation.js';
import { serializeSharedAuthor, serializeSharedWish } from '../serializers/shared-wishlist.js';
import { isSharedWishlistToken } from '../utils/shared-wishlist-token.js';
import { validateId } from '../validators/collection-validator.js';

const LINK_UNAVAILABLE_MESSAGE = 'This wish list is unavailable.';

const ReservationState = Object.freeze({
  AVAILABLE: 'available',
  RESERVED_BY_YOU: 'reserved-by-you',
  RESERVED: 'reserved',
});

const requireSharedCollection = async (token, session) => {
  if (!isSharedWishlistToken(token)) {
    throw new HttpError(404, LINK_UNAVAILABLE_MESSAGE, { code: ApiErrorCode.LIST_UNAVAILABLE });
  }

  const filter = { shareToken: token };
  const collectionQuery = session
    ? Collection.findOneAndUpdate(filter, { $inc: { __v: 1 } }, { session, timestamps: false })
    : Collection.findOne(filter);
  const collection = await collectionQuery.select('name userId').lean();

  if (!collection) throw new HttpError(404, LINK_UNAVAILABLE_MESSAGE, { code: ApiErrorCode.LIST_UNAVAILABLE });

  return collection;
};

const getEligibleWishFilter = (collection) => ({
  userId: collection.userId,
  collectionIds: collection._id,
  $expr: { $eq: ['$isHidden', false] },
  $or: [{ $expr: { $eq: ['$isCompleted', false] } }, { isCompleted: { $exists: false } }],
});

const getReservationState = (reservation, guestHash) => {
  if (!reservation) return ReservationState.AVAILABLE;

  return guestHash && reservation.guestHash === guestHash
    ? ReservationState.RESERVED_BY_YOU
    : ReservationState.RESERVED;
};

const rejectOwner = (collection, userId) => {
  if (collection.userId.toString() === userId) {
    throw new HttpError(403, 'The list owner cannot reserve gifts.', { code: ApiErrorCode.OWNER_CANNOT_RESERVE });
  }
};

export const verifyGuestAccess = async (token, userId) => {
  const collection = await requireSharedCollection(token);

  rejectOwner(collection, userId);
};

export const getSharedWishlist = async ({ token, userId, guestHash }) => {
  const collection = await requireSharedCollection(token);
  const [author, wishes] = await Promise.all([
    User.findById(collection.userId).select('name email avatarUrl').lean(),
    Wish.find(getEligibleWishFilter(collection))
      .select('title imageUrls imageUrl prices primaryCurrency url')
      .sort({ date: -1, _id: -1 })
      .lean(),
  ]);

  if (!author) throw new HttpError(404, LINK_UNAVAILABLE_MESSAGE, { code: ApiErrorCode.LIST_UNAVAILABLE });

  const payload = {
    list: { name: collection.name },
    author: serializeSharedAuthor(author),
    cards: wishes.map(serializeSharedWish),
  };

  if (collection.userId.toString() === userId || !wishes.length) return payload;

  const reservations = await WishReservation.find({ _id: { $in: wishes.map((wish) => wish._id) } }).lean();
  const reservationsByWish = new Map(reservations.map((reservation) => [reservation._id.toString(), reservation]));

  return {
    ...payload,
    cards: payload.cards.map((card) => ({
      ...card,
      reservation: getReservationState(reservationsByWish.get(card.id), guestHash),
    })),
  };
};

const withEligibleWish = async ({ token, wishId, userId, guestHash }, updateReservation) => {
  return mongoose.connection.transaction(async (session) => {
    // Write locks keep revocation, wish edits, and reservation changes in a consistent order.
    const collection = await requireSharedCollection(token, session);

    rejectOwner(collection, userId);

    const filter = { ...getEligibleWishFilter(collection), _id: validateId(wishId) };
    const wish = await Wish.updateOne(filter, { $inc: { __v: 1 } }, { session });

    if (!wish.matchedCount) {
      throw new HttpError(404, 'This wish is no longer available.', { code: ApiErrorCode.WISH_UNAVAILABLE });
    }
    if (!guestHash) {
      throw new HttpError(428, 'Set up this browser to reserve gifts.', {
        code: ApiErrorCode.RESERVATION_SETUP_REQUIRED,
      });
    }

    return updateReservation(session);
  });
};

export const reserveSharedWish = async (access) => {
  const { wishId, guestHash } = access;

  return withEligibleWish(access, async (session) => {
    const reservation = await WishReservation.findById(wishId).session(session).lean();
    const state = getReservationState(reservation, guestHash);

    if (state === ReservationState.RESERVED) {
      throw new HttpError(409, 'Someone else already reserved this gift.', { code: ApiErrorCode.ALREADY_RESERVED });
    }

    if (state === ReservationState.AVAILABLE) {
      await WishReservation.create([{ _id: wishId, guestHash }], { session });
    }

    return ReservationState.RESERVED_BY_YOU;
  });
};

export const releaseSharedWish = async (access) => {
  const { wishId, guestHash } = access;

  return withEligibleWish(access, async (session) => {
    const result = await WishReservation.deleteOne({ _id: wishId, guestHash }, { session });

    if (!result.deletedCount && (await WishReservation.exists({ _id: wishId }).session(session))) {
      throw new HttpError(409, 'This gift was reserved in another browser.', {
        code: ApiErrorCode.RESERVED_IN_ANOTHER_BROWSER,
      });
    }

    return ReservationState.AVAILABLE;
  });
};
