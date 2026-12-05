import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';

import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import { getCloudinaryConfig, uploadBufferToCloudinary } from './cloudinary/index.js';

const AVATAR_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_AVATAR_INPUT_PIXELS = 40_000_000;
const AVATAR_SIZE = 512;

export const uploadProfileAvatar = async (photo) => {
  let avatar;

  try {
    const image = sharp(Buffer.from(await photo.arrayBuffer()), {
      limitInputPixels: MAX_AVATAR_INPUT_PIXELS,
    });
    
    const { mediaType } = await image.metadata();

    if (!AVATAR_MIME_TYPES.includes(mediaType)) {
      throw new Error('Unsupported avatar format');
    }

    avatar = await image
      .rotate()
      .resize(AVATAR_SIZE, AVATAR_SIZE, { fit: 'inside', withoutEnlargement: true })
      .webp()
      .toBuffer();
  } catch {
    throw new HttpError(400, 'Use a valid JPEG, PNG, WebP or AVIF photo.', { code: ApiErrorCode.UNSUPPORTED_PHOTO });
  }

  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new HttpError(503, 'Photo uploads are unavailable.', { code: ApiErrorCode.PHOTO_UPLOADS_UNAVAILABLE });
  }

  try {
    const { secure_url: avatarUrl, public_id: avatarPublicId } = await uploadBufferToCloudinary(avatar);

    return { avatarUrl, avatarPublicId };
  } catch (error) {
    console.error('Profile photo upload failed', error);
    throw new HttpError(503, 'Could not upload your photo. Try again.', { code: ApiErrorCode.PHOTO_UPLOAD_FAILED });
  }
};

export const deleteProfileAvatar = async (publicId) => {
  if (!publicId) return;

  try {
    const { result } = await cloudinary.uploader.destroy(publicId, { timeout: 10000, invalidate: true });

    if (!['ok', 'not found'].includes(result)) console.error('Profile photo cleanup failed', result);
  } catch (error) {
    console.error('Profile photo cleanup failed', error);
  }
};
