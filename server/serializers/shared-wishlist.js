import { SUPPORTED_CURRENCIES } from '../constants/currencies.js';

const MAX_URL_LENGTH = 4096;

const getHttpUrl = (value) => {
  if (typeof value !== 'string' || value.length > MAX_URL_LENGTH || !/^https?:\/\//i.test(value)) {
    return undefined;
  }

  const url = URL.parse(value);

  if (!url || url.username || url.password) return undefined;

  return value;
};

export const serializeSharedAuthor = ({ name, email, avatarUrl }) => {
  const displayName = typeof name === 'string' ? name.trim() : '';
  const isAccountEmail = typeof email === 'string' && displayName.toLowerCase() === email.toLowerCase();
  const isEmail = isAccountEmail || /^[^\s@]+@[^\s@]+$/.test(displayName);

  return {
    name: displayName && !isEmail ? displayName : 'Wish list owner',
    avatarUrl: getHttpUrl(avatarUrl),
  };
};

export const serializeSharedWish = (wish) => {
  const currency = wish.primaryCurrency;
  const amount = wish.prices?.[currency];
  const hasPrice = SUPPORTED_CURRENCIES.includes(currency) && Number.isFinite(amount) && amount >= 0;

  return {
    id: wish._id.toString(),
    title: wish.title,
    imageUrl: getHttpUrl(wish.imageUrls?.[0]) ?? getHttpUrl(wish.imageUrl),
    price: hasPrice ? { amount, currency } : undefined,
    storeUrl: getHttpUrl(wish.url),
  };
};
