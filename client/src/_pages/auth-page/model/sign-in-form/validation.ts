import type { useTranslations } from 'next-intl';
import { object, type ObjectSchema, string } from 'yup';

import { SignInResource } from '../types';

export const createSignInSchema = (
  t: ReturnType<typeof useTranslations<'AUTH.SIGN_IN'>>,
): ObjectSchema<SignInResource> =>
  object({
    email: string().trim().email(t('EMAIL_INVALID')).required(t('EMAIL_REQUIRED')),
    password: string().required(t('PASSWORD_REQUIRED')),
  });
