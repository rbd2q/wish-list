import type { useTranslations } from 'next-intl';
import { mixed } from 'yup';

import { PROFILE_AVATAR_CONFIG } from '../config/profile-avatar';

export type TranslateProfilePhoto = ReturnType<typeof useTranslations<'PROFILE_PHOTO'>>;

export const getAvatarError = (photo: File, t: TranslateProfilePhoto) => {
  if (!photo.size || !PROFILE_AVATAR_CONFIG.mimeTypes.some((mimeType) => mimeType === photo.type)) {
    return t('ERROR_FORMAT');
  }

  if (photo.size > PROFILE_AVATAR_CONFIG.maxBytes) {
    return t('ERROR_TOO_LARGE', { max: PROFILE_AVATAR_CONFIG.maxMegabytes });
  }

  return undefined;
};

export const createProfilePhotoSchema = (t: TranslateProfilePhoto) =>
  mixed<File>()
    .nullable()
    .test('profile-photo', (photo, context) => {
      const message = photo && getAvatarError(photo, t);

      return message ? context.createError({ message }) : true;
    });
