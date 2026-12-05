import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

import { SESSION_QUERY_KEYS, type UserResource } from '@/entities/session';
import { useApi, useApiErrorMessage } from '@/shared/api';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import type { EditProfileValues } from '../model';

export const useSaveProfile = () => {
  const t = useTranslations('PROFILE.EDIT');
  const getApiErrorMessage = useApiErrorMessage();
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (changes: Partial<EditProfileValues>) => {
      const url = '/api/users/current';

      const { data } = changes.photo
        ? await api.patchForm<UserResource>(url, changes)
        : await api.patch<UserResource>(url, changes);

      return data;
    },
    onSuccess: async (user) => {
      await queryClient.cancelQueries({ queryKey: SESSION_QUERY_KEYS.currentUser });
      queryClient.setQueryData<UserResource>(SESSION_QUERY_KEYS.currentUser, (currentUser) =>
        currentUser?.id === user.id ? user : currentUser,
      );
      await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEYS.stats });
      showSuccessToast(t('SUCCESS'));
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_SAVE_FAILED')));
    },
  });
};
