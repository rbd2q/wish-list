import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';

import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import User from '../models/User.js';
import { deleteProfileAvatar, uploadProfileAvatar } from '../services/profile-avatar.js';
import {
  clearSessionCookie,
  createSession,
  getRefreshSessionUserId,
  refreshSession,
  revokeSession,
} from '../services/session.js';
import { getAccessUserId } from '../utils/check-auth.js';

const EMAIL_ALREADY_TAKEN_MESSAGE = 'This e-mail has been already taken';

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new HttpError(400, 'Something went wrong while login', { errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    throw new HttpError(400, 'User does not exist', { code: ApiErrorCode.INCORRECT_CREDENTIALS });
  }

  const isMatchPassword = await bcrypt.compare(password, user.password);
  if (!isMatchPassword) {
    throw new HttpError(400, 'Incorrect e-mail or password', { code: ApiErrorCode.INCORRECT_CREDENTIALS });
  }

  await createSession(req, res, user.id);
  res.json({ userId: user.id });
};

export const register = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    throw new HttpError(400, 'Something went wrong while creating user', { errors: errors.array() });
  }
  const { name, email, password, preferredCurrency, birthDate, phone } = req.body;
  const candidate = await User.findOne({ email });

  if (candidate) {
    throw new HttpError(400, EMAIL_ALREADY_TAKEN_MESSAGE, { code: ApiErrorCode.EMAIL_ALREADY_TAKEN });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = new User({ name, email, password: hashedPassword, preferredCurrency, birthDate, phone });

  if (req.registrationPhoto) {
    await user.validate();
    const avatar = await uploadProfileAvatar(req.registrationPhoto);
    user.set(avatar);
  }

  try {
    await user.save();
  } catch (error) {
    if (user.avatarPublicId) {
      // A database error can arrive after the write was applied.
      const saved = await User.exists({ _id: user._id, avatarPublicId: user.avatarPublicId }).catch(() => undefined);

      if (saved === null) await deleteProfileAvatar(user.avatarPublicId);
    }

    if (error.code === 11000 && error.keyPattern?.email) {
      throw new HttpError(400, EMAIL_ALREADY_TAKEN_MESSAGE, { code: ApiErrorCode.EMAIL_ALREADY_TAKEN });
    }

    throw error;
  }

  res.status(201).json({ message: 'User has been created!' });
};

export const bootstrapSession = async (req, res) => {
  const userId = getAccessUserId(req) ?? (await getRefreshSessionUserId(req));

  res.json({ userId });
};

export const getSession = (req, res) => {
  res.json({ userId: req.userId });
};

export const logout = async (req, res) => {
  await revokeSession(req);
  clearSessionCookie(res);
  res.sendStatus(204);
};

export const refresh = async (req, res) => {
  const userId = await refreshSession(req, res);

  res.json({ userId });
};
