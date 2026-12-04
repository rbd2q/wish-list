import { DEFAULT_WISH_PRIORITY } from '../constants/wishes.js';

export const serializePublicWish = (wish) => ({
  id: wish._id.toString(),
  title: wish.title,
  description: wish.description,
  url: wish.url,
  prices: wish.prices ?? {},
  primaryCurrency: wish.primaryCurrency,
  imageUrls: wish.imageUrls ?? [],
});

export const serializeWish = (wish, viewerId) => {
  if (!wish) return null;

  const data = {
    ...serializePublicWish(wish),
    isHidden: wish.isHidden,
    tags: wish.tags,
    date: wish.date,
    userId: wish.userId?.toString(),
    sourceWishId: wish.sourceWishId?.toString(),
    isCompleted: wish.isCompleted,
    priority: wish.priority ?? DEFAULT_WISH_PRIORITY,
  };

  if (viewerId && wish.userId?.toString() === viewerId) {
    data.collectionIds = (wish.collectionIds ?? []).map((id) => id.toString());
  }

  return data;
};
