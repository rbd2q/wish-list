import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

import { type Collection, COLLECTION_QUERY_KEYS } from '@/entities/collection';
import { SESSION_QUERY_KEYS } from '@/entities/session';
import { WISHLIST_QUERY_KEYS } from '@/entities/wish';
import { useApi, useApiErrorMessage } from '@/shared/api';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

export const useDeleteCollection = (id: string) => {
  const t = useTranslations('DELETE_COLLECTION');
  const getApiErrorMessage = useApiErrorMessage();
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await api.delete(`/api/collections/${encodeURIComponent(id)}`);
    },
    onSuccess: () => {
      queryClient.setQueryData<Collection[]>(COLLECTION_QUERY_KEYS.all, (collections) =>
        collections?.filter((collection) => collection.id !== id),
      );
      queryClient.removeQueries({ queryKey: COLLECTION_QUERY_KEYS.detail(id), exact: true });
      Promise.all([
        queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEYS.stats }),
        queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEYS.recent }),
        queryClient.invalidateQueries({ queryKey: COLLECTION_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEYS.currentUser }),
        queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEYS.details }),
      ]);
      showSuccessToast(t('SUCCESS_MESSAGE'));
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_MESSAGE')));
    },
  });
};
