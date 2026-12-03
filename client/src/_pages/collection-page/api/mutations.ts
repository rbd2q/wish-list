import { type QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';

import { type Collection, COLLECTION_QUERY_KEYS } from '@/entities/collection';
import { WISHLIST_QUERY_KEYS, type WishListItemType } from '@/entities/wish';
import { getApiErrorMessage, useApi } from '@/shared/api';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import { MembershipAction, SharingAction } from '../model';

export const useChangeMembership = (collectionId: string) => {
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
      showErrorToast(getApiErrorMessage(error, 'Could not update the collection. Try again.'));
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
      showSuccessToast(isShared ? 'Sharing enabled.' : 'Sharing disabled.');
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Could not change sharing. Try again.'));
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: COLLECTION_QUERY_KEYS.all });
    },
  });
};

export const useReadSharingLink = (collectionId: string) => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.get<{ shareToken: string | null }>(getSharingEndpoint(collectionId));

      return data.shareToken;
    },
    onSuccess: (shareToken) => {
      updateSharingStatus(queryClient, collectionId, !!shareToken);

      if (!shareToken) showErrorToast('Sharing is disabled for this collection.');
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Could not check the sharing link. Try again.'));
    },
  });
};
