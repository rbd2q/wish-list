import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { useApi } from '@/shared/api';

import { getSharedWishlistEndpoint } from './endpoint';
import { SHARED_WISHLIST_QUERY_KEYS } from './query-keys';
import type { SharedWishlist } from './types';

export const useSharedWishlist = (token: string) => {
  const api = useApi();

  const query = useQuery({
    queryKey: SHARED_WISHLIST_QUERY_KEYS.detail(token),
    gcTime: 0,
    refetchOnWindowFocus: 'always',
    queryFn: async ({ signal }) => {
      const { data } = await api.get<SharedWishlist>(getSharedWishlistEndpoint(token), { signal });

      return data;
    },
  });
  const { refetch } = query;

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) refetch();
    };

    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [refetch]);

  return query;
};
