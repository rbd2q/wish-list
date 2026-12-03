import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';

import { AuthContext, signInSession } from '@/entities/session';
import { getApiErrorMessage, useApi } from '@/shared/api';
import { navigationConfig } from '@/shared/config/navigation';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';

import type { SignInResource, SignUpResource } from '../model';
import { AUTH_MUTATION_KEYS } from './mutation-keys';

export const useSignIn = (): UseMutationResult<void, unknown, SignInResource> => {
  const { login } = useContext(AuthContext);
  const router = useRouter();

  return useMutation({
    mutationKey: AUTH_MUTATION_KEYS.signIn,
    mutationFn: async (formData: SignInResource) => {
      const data = await signInSession(formData);
      login(data.userId);
      router.replace(navigationConfig.home);
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Unable to sign in. Please try again.'));
    },
  });
};

export const useSignUp = (): UseMutationResult<void, unknown, SignUpResource> => {
  const { login } = useContext(AuthContext);
  const router = useRouter();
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
        const data = await signInSession({ email: formData.email, password: formData.password });
        login(data.userId);
        router.replace(navigationConfig.home);
      } catch {
        showErrorToast('Your account was created, but automatic sign-in failed. Please sign in.');
      }
    },
    onError: (error) => {
      showErrorToast(getApiErrorMessage(error, 'Unable to create your account. Please try again.'));
    },
  });
};
