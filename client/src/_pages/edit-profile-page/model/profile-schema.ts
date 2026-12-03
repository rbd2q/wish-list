import { type InferType, mixed, object, string } from 'yup';

import { profilePhotoSchema } from '@/features/select-profile-photo';
import { CurrencyEnum } from '@/shared/lib/currency';

import { PROFILE_NAME_MAX_LENGTH } from '../config';

export const profileSchema = object({
  name: string()
    .trim()
    .required('Enter your display name.')
    .max(PROFILE_NAME_MAX_LENGTH, `Use up to ${PROFILE_NAME_MAX_LENGTH} characters.`),
  preferredCurrency: mixed<CurrencyEnum>()
    .oneOf(Object.values(CurrencyEnum), 'Choose a currency.')
    .required('Choose a currency.'),
  photo: profilePhotoSchema,
});

export type EditProfileValues = InferType<typeof profileSchema>;
