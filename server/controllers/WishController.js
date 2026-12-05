import { validationResult } from 'express-validator';
import mongoose, { isObjectIdOrHexString } from 'mongoose';

import { RECENT_WISHES_LIMIT } from '../constants/wishes.js';
import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import Wish from '../models/Wish.js';
import WishReservation from '../models/WishReservation.js';
import { serializePublicWish, serializeWish } from '../serializers/wish.js';
import { requireOwnCollection, setWishCollections } from '../services/collections.js';
import { copyWish } from '../services/copy-wish.js';
import { createWish } from '../services/create-wish.js';
import { uploadWishImage } from '../services/wish-images.js';
import { updateWish } from '../services/update-wish.js';
import { fetchPublicUrl } from '../utils/fetch-public-url.js';
import { getPrices } from '../utils/get-prices.js';
import { parseProduct } from '../utils/parse-product.js';
import { validateCollectionIds, validateId } from '../validators/collection-validator.js';
import { validateWishCreate, validateWishUpdate } from '../validators/wish-validator.js';

export const getIdeas = async (req, res) => {
  const excludedUserIds = req.userId ? [null, req.userId] : [null];
  const wishes = await Wish.find({ isHidden: false, userId: { $exists: true, $nin: excludedUserIds } });

  return res.json(wishes.map(serializePublicWish));
};

export const getAllMyWishes = async (req, res) => {
  res.set('Cache-Control', 'private, no-store');

  const filter = { userId: req.userId };
  const { collectionId, withoutCollection } = req.query;

  if (collectionId !== undefined && withoutCollection !== undefined) {
    throw new HttpError(400, 'Use either collectionId or withoutCollection');
  }
  if (collectionId !== undefined) {
    const collection = await requireOwnCollection(req.userId, collectionId);
    filter.collectionIds = collection._id;
  }
  if (withoutCollection !== undefined) {
    if (withoutCollection !== 'true') throw new HttpError(400, 'withoutCollection must be true');
    filter['collectionIds.0'] = { $exists: false };
  }

  const wishes = await Wish.find(filter);
  return res.json(wishes.map((wish) => serializeWish(wish, req.userId)));
};

export const getRecentMyWishes = async (req, res) => {
  const wishes = await Wish.find({ userId: req.userId }).sort({ date: -1, _id: -1 }).limit(RECENT_WISHES_LIMIT);

  return res.json(wishes.map((wish) => serializeWish(wish, req.userId)));
};

export const getWishListItem = async (req, res) => {
  const wish = await Wish.findById(validateId(req.params.id));
  if (!wish) throw new HttpError(404, 'This item does not exist', { code: ApiErrorCode.WISH_NOT_FOUND });

  const isOwner = req.userId && wish.userId?.toString() === req.userId;
  if (wish.isHidden !== false && !isOwner) {
    throw new HttpError(404, 'This item does not exist', { code: ApiErrorCode.WISH_NOT_FOUND });
  }

  return res.json(req.userId ? serializeWish(wish, req.userId) : serializePublicWish(wish));
};

export const create = async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    throw new HttpError(400, 'Expected a JSON object');
  }
  const wish = await createWish({ userId: req.userId, data: validateWishCreate(req.body) });

  return res.status(201).json(serializeWish(wish, req.userId));
};

export const copy = async (req, res) => {
  if (!isObjectIdOrHexString(req.params.id)) {
    throw new HttpError(400, 'Invalid wish ID');
  }

  const wish = await copyWish({ userId: req.userId, wishId: req.params.id });
  if (!wish) {
    throw new HttpError(404, 'This item does not exist', { code: ApiErrorCode.WISH_NOT_FOUND });
  }

  return res.status(201).json(serializeWish(wish, req.userId));
};

export const parse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new HttpError(400, 'Invalid request data', { errors: errors.array() });
  }

  const url = req.body?.url;
  if (!url) {
    throw new HttpError(400, 'URL is required');
  }

  const response = await fetchPublicUrl(url);
  if (!response.ok) {
    throw new HttpError(response.status, 'Failed to fetch data from the website', {
      code: ApiErrorCode.PRODUCT_WEBSITE_UNAVAILABLE,
    });
  }

  const parsed = await parseProduct(response.body.toString('utf8'), response.url);
  if (!parsed.title) {
    throw new HttpError(400, 'Could not extract product data from this page', {
      code: ApiErrorCode.PRODUCT_DATA_UNAVAILABLE,
    });
  }

  const primaryCurrency = parsed.primaryCurrency ?? 'USD';
  const pricesObject =
    parsed.price != null && Number.isFinite(parsed.price) ? await getPrices(primaryCurrency, parsed.price) : {};

  return res.status(200).json({
    title: parsed.title,
    description: parsed.description ?? undefined,
    url,
    imageUrl: parsed.imageUrl ?? undefined,
    images: parsed.images ?? [],
    price: parsed.price ?? undefined,
    prices: pricesObject,
    primaryCurrency,
  });
};

export const update = async (req, res) => {
  const body = req.headers['content-length'] === '0' ? undefined : req.body;
  const data = validateWishUpdate(body);
  const wish = await updateWish({ userId: req.userId, wishId: req.params.id, data });

  return res.status(201).json(serializeWish(wish, req.userId));
};

export const updateCollections = async (req, res) => {
  if (!req.body || Object.keys(req.body).length !== 1 || !Object.hasOwn(req.body, 'collectionIds')) {
    throw new HttpError(400, 'Expected collectionIds only');
  }
  const collectionIds = validateCollectionIds(req.body.collectionIds);
  const wish = await setWishCollections(req.userId, req.params.id, collectionIds);
  return res.json(serializeWish(wish, req.userId));
};

export const deleteItem = async (req, res) => {
  const wishId = validateId(req.params.id);
  const wish = await mongoose.connection.transaction(async (session) => {
    const deletedWish = await Wish.findOneAndDelete({ _id: wishId, userId: req.userId }, { session });

    if (!deletedWish) throw new HttpError(404, 'Wish not found', { code: ApiErrorCode.WISH_NOT_FOUND });

    await WishReservation.deleteOne({ _id: wishId }, { session });

    return deletedWish;
  });

  return res.status(201).json(serializeWish(wish, req.userId));
};

export const uploadImage = async (req, res) => {
  const imageUrl = await uploadWishImage(req.userId, req.body);

  return res.status(201).json({ imageUrl });
};
