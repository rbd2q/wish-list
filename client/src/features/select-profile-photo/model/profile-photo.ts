import { mixed } from 'yup';

import { PROFILE_AVATAR_CONFIG } from '../config/profile-avatar';

export const getAvatarError = (photo: File) => {
  if (!photo.size || !PROFILE_AVATAR_CONFIG.mimeTypes.some((mimeType) => mimeType === photo.type)) {
    return `Choose a ${PROFILE_AVATAR_CONFIG.formatsLabel} photo.`;
  }

  if (photo.size > PROFILE_AVATAR_CONFIG.maxBytes) {
    return `Choose a photo up to ${PROFILE_AVATAR_CONFIG.maxMegabytes} MB.`;
  }

  return undefined;
};

export const profilePhotoSchema = mixed<File>()
  .nullable()
  .test('profile-photo', 'Choose a valid photo.', (photo, context) => {
    const message = photo && getAvatarError(photo);

    return message ? context.createError({ message }) : true;
  });
