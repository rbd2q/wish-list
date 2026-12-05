import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';

import { useApi } from '@/shared/api';

import { AuthContext, type UserResource } from '../model';
import { SESSION_QUERY_KEYS } from './query-keys';
import type { CurrentUserStats } from './types';

export const useCurrentUser = (): UseQueryResult<UserResource> => {
  const t = useTranslations('COMMON');
  const api = useApi();
  const { isAuthenticated } = useContext(AuthContext);

  return useQuery({
    queryKey: SESSION_QUERY_KEYS.currentUser,
    enabled: isAuthenticated,
    meta: { errorMessage: t('ERROR_LOAD_PROFILE') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<UserResource>(`/api/users/current`, { signal });

      return data;
    },
  });
};

export const useCurrentUserStats = (): UseQueryResult<CurrentUserStats> => {
  const t = useTranslations('COMMON');
  const api = useApi();

  return useQuery({
    queryKey: SESSION_QUERY_KEYS.stats,
    meta: { errorMessage: t('ERROR_LOAD_PROFILE_STATISTICS') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<CurrentUserStats>('/api/users/current/stats', { signal });

      return data;
    },
  });
};
