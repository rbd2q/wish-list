import type { useTranslations } from 'next-intl';
import { type InferType, mixed, object, string } from 'yup';

import { createProfilePhotoSchema, type TranslateProfilePhoto } from '@/features/select-profile-photo';
import { CurrencyEnum } from '@/shared/lib/currency';

import { PROFILE_NAME_MAX_LENGTH } from '../config';

export const createProfileSchema = (
  t: ReturnType<typeof useTranslations<'PROFILE.EDIT'>>,
  tPhoto: TranslateProfilePhoto,
) =>
  object({
    name: string()
      .trim()
      .required(t('NAME_REQUIRED'))
      .max(PROFILE_NAME_MAX_LENGTH, t('NAME_TOO_LONG', { max: PROFILE_NAME_MAX_LENGTH })),
    preferredCurrency: mixed<CurrencyEnum>()
      .oneOf(Object.values(CurrencyEnum), t('CURRENCY_REQUIRED'))
      .required(t('CURRENCY_REQUIRED')),
    photo: createProfilePhotoSchema(tPhoto),
  });

export type EditProfileValues = InferType<ReturnType<typeof createProfileSchema>>;
