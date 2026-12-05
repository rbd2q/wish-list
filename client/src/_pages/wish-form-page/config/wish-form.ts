const PHOTO_MAX_SIZE_MIB = 10;

export const WISH_FORM_CONFIG = {
  urlMaxLength: 4096,
  titleMaxLength: 500,
  descriptionMaxLength: 10000,
  photosMaxCount: 5,
  photoMaxSizeMib: PHOTO_MAX_SIZE_MIB,
  photoMaxSizeBytes: PHOTO_MAX_SIZE_MIB * 1024 * 1024,
} as const;
