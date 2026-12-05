import { MAX_AVATAR_BYTES } from '../config/profile-upload.js';
import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';

export const parseMultipartForm = async (req, formName) => {
  let form;

  try {
    form = await new Response(req.body, { headers: { 'Content-Type': req.get('Content-Type') } }).formData();
  } catch {
    throw new HttpError(400, `Invalid ${formName} form.`);
  }

  const fields = [...form.keys()];

  if (new Set(fields).size !== fields.length) {
    throw new HttpError(400, `Send each ${formName} field once.`);
  }

  return Object.fromEntries(form);
};

export const validateProfilePhoto = (photo) => {
  if (!(photo instanceof File) || !photo.size) {
    throw new HttpError(400, 'Choose a valid photo file.', { code: ApiErrorCode.INVALID_PHOTO });
  }

  if (photo.size > MAX_AVATAR_BYTES) {
    throw new HttpError(413, 'Choose a photo up to 5 MB.', { code: ApiErrorCode.PHOTO_TOO_LARGE });
  }
};
