'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useContext, useEffect, useState } from 'react';

import { AuthContext } from '@/entities/session';
import { useApiErrorMessage } from '@/shared/api';
import { showErrorToast } from '@/shared/lib/notifications';
import { FCWithChildren } from '@/shared/lib/react';

export const QueryCacheProvider: FCWithChildren = ({ children }) => {
  const getApiErrorMessage = useApiErrorMessage();
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: false, refetchOnWindowFocus: false },
        },
      }),
  );

  useEffect(() => {
    queryClient.getQueryCache().config.onError = (error, query) => {
      const message = query.meta?.errorMessage;

      if (typeof message === 'string') {
        showErrorToast(getApiErrorMessage(error, message));
      }
    };
  }, [getApiErrorMessage, queryClient]);

  useEffect(
    () => () => {
      void queryClient.cancelQueries();
    },
    [queryClient],
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

export const SessionQueryProvider: FCWithChildren = ({ children }) => {
  const { userId } = useContext(AuthContext);

  return <QueryCacheProvider key={userId ?? 'guest'}>{children}</QueryCacheProvider>;
};

export const PublicWishlistQueryProvider = QueryCacheProvider;
