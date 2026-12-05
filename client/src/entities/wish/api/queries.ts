import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useTranslations } from 'next-intl';

import { useApi } from '@/shared/api';

import type { WishCatalogItem, WishListItemType } from '../model';
import { WISHLIST_QUERY_KEYS } from './query-keys';

export const useGetMyWishlist = (): UseQueryResult<WishListItemType[]> => {
  const t = useTranslations('WISH');
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.currentUser,
    meta: { errorMessage: t('LOAD_WISHLIST_FAILED') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishListItemType[]>(`/api/wish`, { signal });

      return data;
    },
  });
};

export const useGetWishItem = (itemId: string): UseQueryResult<WishCatalogItem | WishListItemType | null> => {
  const t = useTranslations('WISH');
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.detail(itemId),
    enabled: !!itemId,
    meta: { errorMessage: t('LOAD_WISH_FAILED') },
    queryFn: async ({ signal }) => {
      try {
        const { data } = await api.get<WishCatalogItem | WishListItemType>(`/api/wish/${encodeURIComponent(itemId)}`, {
          signal,
        });

        return data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 404) return null;

        throw error;
      }
    },
  });
};

export const useGetIdeas = (): UseQueryResult<WishCatalogItem[]> => {
  const t = useTranslations('IDEAS');
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.ideas,
    meta: { errorMessage: t('LOAD_FAILED') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishCatalogItem[]>(`/api/wish/ideas`, { signal });

      return data;
    },
  });
};

export const useRecentWishes = (): UseQueryResult<WishListItemType[]> => {
  const t = useTranslations('WISH');
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.recent,
    meta: { errorMessage: t('LOAD_RECENT_WISHES_FAILED') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishListItemType[]>('/api/wish/recent', { signal });

      return data;
    },
  });
};
