import { CurrencyEnum, PriceType } from '@/shared/lib/currency';

import type { WishPriority } from './wish-priority';

export interface WishCatalogItem {
  id: string;
  title: string;
  description?: string;
  url?: string;
  prices: PriceType;
  primaryCurrency: CurrencyEnum;
  imageUrls: string[];
}

export interface WishListItemType extends WishCatalogItem {
  collectionIds?: string[];
  sourceWishId?: string;
  priority: WishPriority;
  isHidden: boolean;
  userId: string;
  isCompleted: boolean;
  date: Date;
  tags?: string[];
}
