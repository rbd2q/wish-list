import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import type { useTranslations } from 'next-intl';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { object, type ObjectSchema, string } from 'yup';

import { createProfilePhotoSchema, type TranslateProfilePhoto } from '@/features/select-profile-photo';
import { CurrencyEnum } from '@/shared/lib/currency';

import { SIGN_UP_PASSWORD_MIN_LENGTH } from '../../config';
import { SignUpResource } from '../types';

export const createSignUpSchema = (
  t: ReturnType<typeof useTranslations<'AUTH.SIGN_UP'>>,
  tPhoto: TranslateProfilePhoto,
): ObjectSchema<SignUpResource> =>
  object({
    email: string().trim().email(t('EMAIL_INVALID')).required(t('EMAIL_REQUIRED')),
    name: string().trim().required(t('NAME_REQUIRED')),
    password: string()
      .required(t('PASSWORD_REQUIRED'))
      .min(SIGN_UP_PASSWORD_MIN_LENGTH, t('PASSWORD_MIN_LENGTH', { min: SIGN_UP_PASSWORD_MIN_LENGTH })),
    preferredCurrency: string<CurrencyEnum>()
      .oneOf(Object.values(CurrencyEnum), t('CURRENCY_REQUIRED'))
      .required(t('CURRENCY_REQUIRED')),
    birthDate: string()
      .transform((value) => value || undefined)
      .optional()
      .test('birth-date', t('BIRTH_DATE_INVALID'), (value) => {
        if (!value) return true;
        try {
          return parseDate(value).compare(today(getLocalTimeZone())) <= 0;
        } catch {
          return false;
        }
      }),
    photo: createProfilePhotoSchema(tPhoto),
    phone: string()
      .transform((value) => value || undefined)
      .optional()
      .test('phone', t('PHONE_INVALID'), (value) => !value || isValidPhoneNumber(value)),
  });
