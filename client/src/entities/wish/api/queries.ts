import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

import { useApi } from '@/shared/api';

import type { WishCatalogItem, WishListItemType } from '../model';
import { WISHLIST_QUERY_KEYS } from './query-keys';

export const useGetMyWishlist = (): UseQueryResult<WishListItemType[]> => {
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.currentUser,
    meta: { errorMessage: 'Could not load your wishlist.' },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishListItemType[]>(`/api/wish`, { signal });

      return data;
    },
  });
};

export const useGetWishItem = (itemId: string): UseQueryResult<WishCatalogItem | WishListItemType | null> => {
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.detail(itemId),
    enabled: !!itemId,
    meta: { errorMessage: 'Could not load the wish.' },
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
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.ideas,
    meta: { errorMessage: 'Could not load ideas.' },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishCatalogItem[]>(`/api/wish/ideas`, { signal });

      return data;
    },
  });
};

export const useRecentWishes = (): UseQueryResult<WishListItemType[]> => {
  const api = useApi();

  return useQuery({
    queryKey: WISHLIST_QUERY_KEYS.recent,
    meta: { errorMessage: 'Could not load your recent wishes.' },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<WishListItemType[]>('/api/wish/recent', { signal });

      return data;
    },
  });
};
