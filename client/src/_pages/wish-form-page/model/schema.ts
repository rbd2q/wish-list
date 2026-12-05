import type { useTranslations } from 'next-intl';
import * as yup from 'yup';

import { WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';

import { WISH_FORM_CONFIG } from '../config';

type TranslateWishValidation = ReturnType<typeof useTranslations<'WISH_FORM.VALIDATION'>>;

export const isValidWishUrl = (value: string): boolean => {
  const trimmedValue = value.trim();

  if (!trimmedValue || trimmedValue.length > WISH_FORM_CONFIG.urlMaxLength) return false;

  try {
    const url = new URL(trimmedValue);

    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
};

export const createWishSchema = (t: TranslateWishValidation) =>
  yup.object({
    priority: yup
      .mixed<WishPriority>()
      .oneOf(Object.values(WishPriority), t('PRIORITY_REQUIRED'))
      .required(t('PRIORITY_REQUIRED')),
    title: yup
      .string()
      .trim()
      .max(WISH_FORM_CONFIG.titleMaxLength, t('TITLE_TOO_LONG', { limit: WISH_FORM_CONFIG.titleMaxLength }))
      .required(t('TITLE_REQUIRED')),
    price: yup
      .string()
      .trim()
      .transform((value: string) => value.replace(',', '.'))
      .default('')
      .test(
        'price',
        t('PRICE_INVALID'),
        (value) => !value || (/^\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value))),
      ),
    primaryCurrency: yup
      .mixed<CurrencyEnum>()
      .oneOf(Object.values(CurrencyEnum), t('CURRENCY_REQUIRED'))
      .required(t('CURRENCY_REQUIRED')),
    url: yup
      .string()
      .trim()
      .default('')
      .max(WISH_FORM_CONFIG.urlMaxLength, t('URL_TOO_LONG'))
      .test('http-url', t('URL_INVALID'), (value) => !value || isValidWishUrl(value)),
    photos: yup
      .array()
      .of(
        yup.object({
          id: yup.string().required(t('PHOTO_INVALID')),
          src: yup
            .string()
            .required(t('PHOTO_INVALID'))
            .test('photo-url', t('PHOTO_INVALID'), (value, context) => {
              return context.parent.file instanceof File || isValidWishUrl(value);
            }),
          file: yup.mixed<File>().optional(),
        }),
      )
      .max(WISH_FORM_CONFIG.photosMaxCount, t('PHOTOS_LIMIT', { limit: WISH_FORM_CONFIG.photosMaxCount }))
      .required(t('PHOTO_INVALID')),
    description: yup
      .string()
      .trim()
      .max(
        WISH_FORM_CONFIG.descriptionMaxLength,
        t('DESCRIPTION_TOO_LONG', { limit: WISH_FORM_CONFIG.descriptionMaxLength }),
      )
      .default(''),
    isHidden: yup.boolean().required(t('CHOOSE_VISIBILITY')),
    collectionIds: yup
      .array()
      .of(yup.string().required(t('COLLECTIONS_INVALID')))
      .required(t('COLLECTIONS_INVALID')),
  });

export type WishFormValues = yup.InferType<ReturnType<typeof createWishSchema>>;
