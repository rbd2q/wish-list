import { check } from 'express-validator';

import { HttpError } from '../errors/http-error.js';
import { parseMultipartForm, validateProfilePhoto } from './profile-photo-validator.js';

const REGISTRATION_FIELDS = ['name', 'email', 'password', 'preferredCurrency', 'birthDate', 'phone'];

const parseRegistrationForm = async (req, res, next) => {
  if (!req.is('multipart/form-data')) return next();

  const { photo, ...fields } = await parseMultipartForm(req, 'registration');

  if (
    Object.entries(fields).some(([field, value]) => !REGISTRATION_FIELDS.includes(field) || typeof value !== 'string')
  ) {
    throw new HttpError(400, 'Invalid registration fields.');
  }

  if (photo !== undefined) validateProfilePhoto(photo);

  req.body = fields;
  req.registrationPhoto = photo;

  return next();
};

export const registerValidator = [
  parseRegistrationForm,
  check('email', 'Incorrect e-mail').isEmail(),
  check('password', 'Password must be at least 6 characters long').isLength({ min: 6 }),
];

export const loginValidator = [
  check('email', 'Enter correct e-mail').isEmail(),
  check('password', 'Enter password').exists(),
];
