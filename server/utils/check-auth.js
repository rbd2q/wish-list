import config from 'config';
import jwt from 'jsonwebtoken';

import { ACCESS_COOKIE_NAME, ACCESS_TOKEN_AUDIENCE, ACCESS_TOKEN_ISSUER } from '../config/session.js';
import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';

export const getAccessUserId = (req) => {
  const token = req.cookies[ACCESS_COOKIE_NAME];

  if (!token) return null;

  try {
    const payload = jwt.verify(token, config.get('jwt_secret_key'), {
      algorithms: ['HS256'],
      issuer: ACCESS_TOKEN_ISSUER,
      audience: ACCESS_TOKEN_AUDIENCE,
    });

    return typeof payload.userId === 'string' && /^[a-f0-9]{24}$/i.test(payload.userId)
      ? payload.userId.toLowerCase()
      : null;
  } catch {
    return null;
  }
};

export const checkAuth = (req, res, next) => {
  const userId = getAccessUserId(req);

  // Do not clear cookies here: another tab may already have refreshed them.
  if (!userId) throw new HttpError(401, 'Нет доступа', { code: ApiErrorCode.ACCESS_DENIED });

  req.userId = userId;

  return next();
};

export const optionalAuth = (req, res, next) => {
  const token = req.cookies[ACCESS_COOKIE_NAME];

  if (token) return checkAuth(req, res, next);

  return next();
};
