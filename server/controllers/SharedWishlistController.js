import { createHash } from 'node:crypto';

import { GUEST_COOKIE_NAME, GUEST_COOKIE_OPTIONS } from '../config/shared-wishlist.js';
import {
  getSharedWishlist,
  releaseSharedWish,
  reserveSharedWish,
  verifyGuestAccess,
} from '../services/shared-wishlist.js';
import { generateSharedWishlistToken, isSharedWishlistToken } from '../utils/shared-wishlist-token.js';

const getGuestToken = (req) => {
  const token = req.cookies[GUEST_COOKIE_NAME];

  return isSharedWishlistToken(token) ? token : null;
};

const getGuestAccess = (req) => {
  const guestToken = getGuestToken(req);

  return {
    token: req.params.token,
    wishId: req.params.wishId,
    userId: req.userId,
    guestHash: guestToken ? createHash('sha256').update(guestToken).digest('hex') : undefined,
  };
};

export const getOne = async (req, res) => {
  const list = await getSharedWishlist(getGuestAccess(req));

  return res.json(list);
};

export const prepareGuest = async (req, res) => {
  await verifyGuestAccess(req.params.token, req.userId);

  if (!getGuestToken(req)) {
    res.cookie(GUEST_COOKIE_NAME, generateSharedWishlistToken(), GUEST_COOKIE_OPTIONS);
  }

  return res.status(204).end();
};

export const reserveWish = async (req, res) => {
  const reservation = await reserveSharedWish(getGuestAccess(req));

  return res.json({ reservation });
};

export const releaseWish = async (req, res) => {
  const reservation = await releaseSharedWish(getGuestAccess(req));

  return res.json({ reservation });
};
