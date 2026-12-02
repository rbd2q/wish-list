export const PROFILE_NAME_MAX_LENGTH = 120;

const AVATAR_MAX_MEGABYTES = 5;

export const PROFILE_AVATAR_CONFIG = {
  maxMegabytes: AVATAR_MAX_MEGABYTES,
  maxBytes: AVATAR_MAX_MEGABYTES * 1024 * 1024,
  mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  formatsLabel: 'JPEG, PNG, WebP or AVIF',
} as const;
