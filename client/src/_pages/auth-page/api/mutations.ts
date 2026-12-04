import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';

import { signInSession } from '@/entities/session';
import { getApiErrorMessage, useApi } from '@/shared/api';
import { navigationConfig } from '@/shared/config/navigation';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import type { SignInResource, SignUpResource } from '../model';
import { AUTH_MUTATION_KEYS } from './mutation-keys';

const useCompleteSignIn = () => {
  const { replace } = useRouter();
  const searchParams = useSearchParams();

  const wishIds = searchParams.getAll('wishId');
  const [wishId] = wishIds;
  const redirectTo = wishIds.length === 1 && wishId ? navigationConfig.wish(wishId) : navigationConfig.wishlist;

  return async (credentials: SignInResource) => {
    await signInSession(credentials);
    replace(redirectTo);
  };
};

export const useSignIn = (): UseMutationResult<void, unknown, SignInResource> => {
  const completeSignIn = useCompleteSignIn();

  return useMutation({
    mutationKey: AUTH_MUTATION_KEYS.signIn,
    mutationFn: completeSignIn,
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Unable to sign in. Please try again.'));
    },
  });
};

export const useSignUp = (): UseMutationResult<void, unknown, SignUpResource> => {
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

      showSuccessToast('User created');
      try {
        await completeSignIn({ email: formData.email, password: formData.password });
      } catch {
        showErrorToast('Your account was created, but automatic sign-in failed. Please sign in.');
      }
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Unable to create your account. Please try again.'));
    },
  });
};
