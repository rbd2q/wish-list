import { MAX_AVATAR_BYTES } from '../config/profile-upload.js';
import { SUPPORTED_CURRENCIES } from '../constants/currencies.js';
import { HttpError } from '../errors/http-error.js';

const MAX_NAME_LENGTH = 120;

const parseMultipart = async (req) => {
  let form;

  try {
    form = await new Response(req.body, { headers: { 'Content-Type': req.get('Content-Type') } }).formData();
  } catch {
    throw new HttpError(400, 'Invalid profile form.');
  }

  const fields = [...form.keys()];

  if (new Set(fields).size !== fields.length) {
    throw new HttpError(400, 'Send each profile field once.');
  }

  return Object.fromEntries(form);
};

export const parseProfileUpdate = async (req) => {
  const isMultipart = req.is('multipart/form-data');
  const body = isMultipart ? await parseMultipart(req) : req.body;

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
    if (!isMultipart || !(photo instanceof File) || !photo.size) {
      throw new HttpError(400, 'Choose a valid photo file.');
    }

    if (photo.size > MAX_AVATAR_BYTES) {
      throw new HttpError(413, 'Choose a photo up to 5 MB.');
    }
  } else if (photo === undefined && !Object.keys(fields).length) {
    throw new HttpError(400, 'Provide at least one profile field.');
  }

  return { fields, photo };
};
