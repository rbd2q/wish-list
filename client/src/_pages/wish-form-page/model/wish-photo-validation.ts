import { WISH_FORM_CONFIG } from '../config';
import { isValidWishUrl } from './schema';
import type { WishPhoto } from './types';

const isInvalidPhotoFile = (file: File) => {
  return (
    !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type) ||
    file.size > WISH_FORM_CONFIG.photoMaxSizeBytes
  );
};

export const getPhotoUrlError = (src: string, photos: WishPhoto[]) => {
  if (!isValidWishUrl(src)) return 'PHOTO_URL_INVALID';

  if (photos.some((photo) => photo.src === src)) return 'PHOTO_DUPLICATE';

  if (photos.length >= WISH_FORM_CONFIG.photosMaxCount) return 'PHOTOS_LIMIT';

  return undefined;
};

export const getPhotoFilesError = (files: File[], photoCount: number) => {
  if (photoCount + files.length > WISH_FORM_CONFIG.photosMaxCount) return 'PHOTO_FILES_LIMIT';

  if (files.some(isInvalidPhotoFile)) return 'PHOTO_FILE_INVALID';

  return undefined;
};
