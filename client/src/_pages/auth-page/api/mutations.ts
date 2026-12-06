import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { signInSession } from '@/entities/session';
import { useRouter } from '@/i18n/navigation';
import { useApi, useApiErrorMessage } from '@/shared/api';
import { navigationConfig } from '@/shared/config/navigation';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import type { SignInResource, SignUpResource } from '../model';
import { AUTH_MUTATION_KEYS } from './mutation-keys';

const useCompleteSignIn = () => {
  const { replace, refresh } = useRouter();
  const searchParams = useSearchParams();

  const wishIds = searchParams.getAll('wishId');
  const [wishId] = wishIds;
  const redirectTo = wishIds.length === 1 && wishId ? navigationConfig.wish(wishId) : navigationConfig.wishlist;

  return async (credentials: SignInResource) => {
    await signInSession(credentials);
    replace(redirectTo);
    refresh();
  };
};

export const useSignIn = (): UseMutationResult<void, unknown, SignInResource> => {
  const t = useTranslations('AUTH.SIGN_IN');
  const getApiErrorMessage = useApiErrorMessage();
  const completeSignIn = useCompleteSignIn();

  return useMutation({
    mutationKey: AUTH_MUTATION_KEYS.signIn,
    mutationFn: completeSignIn,
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_SIGN_IN_FAILED')));
    },
  });
};

export const useSignUp = (): UseMutationResult<void, unknown, SignUpResource> => {
  const t = useTranslations('AUTH.SIGN_UP');
  const getApiErrorMessage = useApiErrorMessage();
  const completeSignIn = useCompleteSignIn();
  const api = useApi();

  return useMutation({
    mutationKey: AUTH_MUTATION_KEYS.signUp,
    mutationFn: async (formData: SignUpResource) => {
      const { photo, ...registration } = formData;
      const url = '/api/auth/register';

      if (photo) {
        await api.postForm(url, { ...registration, photo });
      } else {
        await api.post(url, registration);
      }

      showSuccessToast(t('SUCCESS_ACCOUNT_CREATED'));
      try {
        await completeSignIn({ email: formData.email, password: formData.password });
      } catch {
        showErrorToast(t('ERROR_AUTOMATIC_SIGN_IN_FAILED'));
      }
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, t('ERROR_SIGN_UP_FAILED')));
    },
  });
};
