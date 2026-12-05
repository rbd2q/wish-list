import { type QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

import { type Collection, COLLECTION_QUERY_KEYS } from '@/entities/collection';
import { WISHLIST_QUERY_KEYS, type WishListItemType } from '@/entities/wish';
import { useApi, useApiErrorMessage } from '@/shared/api';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import { MembershipAction, SharingAction } from '../model';

export const useChangeMembership = (collectionId: string) => {
  const t = useTranslations('COLLECTION_DETAILS.MEMBERSHIP');
  const getApiErrorMessage = useApiErrorMessage();
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ wishId, action }: { wishId: string; action: MembershipAction }) => {
      const { data: wish } = await api.get<WishListItemType>(`/api/wish/${wishId}`);
      const currentIds = wish.collectionIds ?? [];
      const collectionIds =
        action === MembershipAction.ADD
          ? [...new Set([...currentIds, collectionId])]
          : currentIds.filter((id) => id !== collectionId);
      const { data } = await api.patch<WishListItemType>(`/api/wish/${wishId}`, { collectionIds });

      return data;
    },
    onSuccess: async (wish) => {
      queryClient.setQueryData(WISHLIST_QUERY_KEYS.detail(wish.id), wish);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEYS.currentUser }),
        queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEYS.recent }),
        queryClient.invalidateQueries({ queryKey: COLLECTION_QUERY_KEYS.all }),
      ]);
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_UPDATE')));
    },
  });
};

const getSharingEndpoint = (collectionId: string) => `/api/collections/${encodeURIComponent(collectionId)}/sharing`;

const updateSharingStatus = (queryClient: QueryClient, collectionId: string, isShared: boolean) => {
  queryClient.setQueryData<Collection>(COLLECTION_QUERY_KEYS.detail(collectionId), (collection) =>
    collection ? { ...collection, isShared } : collection,
  );
  queryClient.setQueryData<Collection[]>(COLLECTION_QUERY_KEYS.all, (collections) =>
    collections?.map((collection) => (collection.id === collectionId ? { ...collection, isShared } : collection)),
  );
};

export const useChangeSharing = (collectionId: string) => {
  const t = useTranslations('COLLECTION_DETAILS.SHARING');
  const getApiErrorMessage = useApiErrorMessage();
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (action: SharingAction) => {
      const endpoint = getSharingEndpoint(collectionId);
      const { data } =
        action === SharingAction.ENABLE
          ? await api.put<Pick<Collection, 'isShared'>>(endpoint)
          : await api.delete<Pick<Collection, 'isShared'>>(endpoint);

      return data;
    },
    onSuccess: ({ isShared }) => {
      updateSharingStatus(queryClient, collectionId, isShared);
      showSuccessToast(isShared ? t('ENABLED') : t('DISABLED'));
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_TOGGLE')));
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: COLLECTION_QUERY_KEYS.all });
    },
  });
};

export const useReadSharingLink = (collectionId: string) => {
  const t = useTranslations('COLLECTION_DETAILS.SHARING');
  const getApiErrorMessage = useApiErrorMessage();
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.get<{ shareToken: string | null }>(getSharingEndpoint(collectionId));

      return data.shareToken;
    },
    onSuccess: (shareToken) => {
      updateSharingStatus(queryClient, collectionId, !!shareToken);

      if (!shareToken) showErrorToast(t('ERROR_DISABLED'));
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_CHECK')));
    },
  });
};
