import { type InferType, mixed, object, string } from 'yup';

import { CurrencyEnum } from '@/shared/lib/currency';

import { PROFILE_AVATAR_CONFIG, PROFILE_NAME_MAX_LENGTH } from '../config';

export const getAvatarError = (photo: File) => {
  if (!photo.size || !PROFILE_AVATAR_CONFIG.mimeTypes.some((mimeType) => mimeType === photo.type)) {
    return `Choose a ${PROFILE_AVATAR_CONFIG.formatsLabel} photo.`;
  }

  if (photo.size > PROFILE_AVATAR_CONFIG.maxBytes) {
    return `Choose a photo up to ${PROFILE_AVATAR_CONFIG.maxMegabytes} MB.`;
  }

  return undefined;
};

export const profileSchema = object({
  name: string()
    .trim()
    .required('Enter your display name.')
    .max(PROFILE_NAME_MAX_LENGTH, `Use up to ${PROFILE_NAME_MAX_LENGTH} characters.`),
  preferredCurrency: mixed<CurrencyEnum>()
    .oneOf(Object.values(CurrencyEnum), 'Choose a currency.')
    .required('Choose a currency.'),
  photo: mixed<File>()
    .nullable()
    .test('profile-photo', 'Choose a valid photo.', (photo, context) => {
      const message = photo && getAvatarError(photo);

      return message ? context.createError({ message }) : true;
    }),
});

export type EditProfileValues = InferType<typeof profileSchema>;
