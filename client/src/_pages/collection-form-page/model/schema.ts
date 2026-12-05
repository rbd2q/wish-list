import type { useTranslations } from 'next-intl';
import * as yup from 'yup';

import { CollectionColor, CollectionIcon } from '@/entities/collection';

import { COLLECTION_FORM_CONFIG } from '../config';

export const createCollectionSchema = (t: ReturnType<typeof useTranslations<'COLLECTION_FORM'>>) =>
  yup.object({
    name: yup
      .string()
      .trim()
      .max(COLLECTION_FORM_CONFIG.nameMaxLength, t('LIMIT_CHARACTERS', { max: COLLECTION_FORM_CONFIG.nameMaxLength }))
      .required(t('NAME_REQUIRED')),
    description: yup
      .string()
      .trim()
      .max(
        COLLECTION_FORM_CONFIG.descriptionMaxLength,
        t('LIMIT_CHARACTERS', { max: COLLECTION_FORM_CONFIG.descriptionMaxLength }),
      )
      .defined(t('DESCRIPTION_INVALID')),
    icon: yup
      .mixed<CollectionIcon>()
      .oneOf(Object.values(CollectionIcon), t('ICON_REQUIRED'))
      .required(t('ICON_REQUIRED')),
    color: yup
      .mixed<CollectionColor>()
      .oneOf(Object.values(CollectionColor), t('COLOR_REQUIRED'))
      .required(t('COLOR_REQUIRED')),
  });
