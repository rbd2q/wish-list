import type { CurrencyEnum } from '@/shared/lib/currency';

import type { ReservationState } from '../model';

export interface SharedWishlistAuthor {
  name: string;
  avatarUrl?: string;
}

export interface SharedWishlistCard {
  id: string;
  title: string;
  imageUrl?: string;
  price?: { amount: number; currency: CurrencyEnum };
  storeUrl?: string;
  reservation?: ReservationState;
}

export interface SharedWishlist {
  list: { name: string };
  author: SharedWishlistAuthor;
  cards: SharedWishlistCard[];
}
