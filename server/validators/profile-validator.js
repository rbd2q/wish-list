import { SUPPORTED_CURRENCIES } from '../constants/currencies.js';
import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import { parseMultipartForm, validateProfilePhoto } from './profile-photo-validator.js';

const MAX_NAME_LENGTH = 120;

export const parseProfileUpdate = async (req) => {
  const isMultipart = req.is('multipart/form-data');
  const body = isMultipart ? await parseMultipartForm(req, 'profile') : req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Invalid profile form.');
  }

  if (Object.keys(body).some((key) => !['name', 'preferredCurrency', 'photo'].includes(key))) {
    throw new HttpError(400, 'Only name, currency and photo can be updated here.');
  }

  const { name, preferredCurrency, photo } = body;
  const fields = {};

  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim() || name.trim().length > MAX_NAME_LENGTH) {
      throw new HttpError(400, `Enter a name between 1 and ${MAX_NAME_LENGTH} characters.`);
    }

    fields.name = name.trim();
  }

  if (preferredCurrency !== undefined) {
    if (!SUPPORTED_CURRENCIES.includes(preferredCurrency)) {
      throw new HttpError(400, 'Choose a supported currency.');
    }

    fields.preferredCurrency = preferredCurrency;
  }

  if (photo !== undefined && photo !== null) {
    if (!isMultipart) throw new HttpError(400, 'Choose a valid photo file.', { code: ApiErrorCode.INVALID_PHOTO });

    validateProfilePhoto(photo);
  } else if (photo === undefined && !Object.keys(fields).length) {
    throw new HttpError(400, 'Provide at least one profile field.');
  }

  return { fields, photo };
};
