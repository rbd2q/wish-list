import { randomBytes } from 'node:crypto';

const TOKEN_BYTES = 32;
const TOKEN_HEX_LENGTH = TOKEN_BYTES * 2;

export const generateSharedWishlistToken = () => randomBytes(TOKEN_BYTES).toString('hex');

export const isSharedWishlistToken = (token) =>
  typeof token === 'string' && token.length === TOKEN_HEX_LENGTH && /^[a-f0-9]+$/.test(token);
