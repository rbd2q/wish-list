import { ACCESS_COOKIE_OPTIONS } from './session.js';

export const GUEST_COOKIE_NAME = 'wish_guest';
export const GUEST_COOKIE_OPTIONS = {
  ...ACCESS_COOKIE_OPTIONS,
  path: '/api/auth/shared/wishlist',
  maxAge: 365 * 24 * 60 * 60 * 1000,
};
