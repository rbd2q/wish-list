import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

import { useApi } from '@/shared/api';

import type { Collection } from '../model';
import { COLLECTION_QUERY_KEYS } from './query-keys';

export const useMyCollections = () => {
  const t = useTranslations('COLLECTION_ENTITY');
  const api = useApi();

  return useQuery({
    queryKey: COLLECTION_QUERY_KEYS.all,
    meta: { errorMessage: t('ERROR_LOAD_ALL') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<Collection[]>('/api/collections', { signal });

      return data;
    },
  });
};

export const useCollection = (id?: string) => {
  const t = useTranslations('COLLECTION_ENTITY');
  const api = useApi();

  return useQuery({
    queryKey: COLLECTION_QUERY_KEYS.detail(id),
    enabled: !!id,
    meta: { errorMessage: t('ERROR_LOAD_ONE') },
    queryFn: async ({ signal }) => {
      const { data } = await api.get<Collection>(`/api/collections/${encodeURIComponent(id ?? '')}`, { signal });

      return data;
    },
  });
};
