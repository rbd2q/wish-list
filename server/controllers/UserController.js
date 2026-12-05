import { DEFAULT_CURRENCY, SUPPORTED_CURRENCIES } from '../constants/currencies.js';
import { ApiErrorCode } from '../errors/api-error-code.js';
import { HttpError } from '../errors/http-error.js';
import Collection from '../models/Collection.js';
import User from '../models/User.js';
import Wish from '../models/Wish.js';
import { serializeUser } from '../serializers/user.js';
import { deleteProfileAvatar, uploadProfileAvatar } from '../services/profile-avatar.js';
import { parseProfileUpdate } from '../validators/profile-validator.js';

export const getCurrentUser = async (req, res) => {
  const user = await User.findById(req.userId);

  if (!user) {
    throw new HttpError(404, 'Пользователь не найден', { code: ApiErrorCode.USER_NOT_FOUND });
  }

  return res.status(200).json(serializeUser(user));
};

export const updateCurrentUser = async (req, res) => {
  const { fields, photo } = await parseProfileUpdate(req);

  if (photo === undefined) {
    const user = await User.findByIdAndUpdate(req.userId, { $set: fields }, { returnDocument: 'after' });

    if (!user) throw new HttpError(404, 'User not found.', { code: ApiErrorCode.USER_NOT_FOUND });

    return res.json(serializeUser(user));
  }

  if (photo === null) {
    const previousUser = await User.findByIdAndUpdate(
      req.userId,
      { $set: fields, $unset: { avatarUrl: 1, avatarPublicId: 1 } },
      { returnDocument: 'before' },
    );
    if (!previousUser) throw new HttpError(404, 'User not found.', { code: ApiErrorCode.USER_NOT_FOUND });

    await deleteProfileAvatar(previousUser.avatarPublicId);

    return res.json({ ...serializeUser(previousUser), ...fields, avatarUrl: undefined });
  }

  if (!(await User.exists({ _id: req.userId }))) {
    throw new HttpError(404, 'User not found.', { code: ApiErrorCode.USER_NOT_FOUND });
  }
  
  const avatar = await uploadProfileAvatar(photo);
  let previousUser;

  try {
    previousUser = await User.findByIdAndUpdate(
      req.userId,
      { $set: { ...fields, ...avatar } },
      { returnDocument: 'before' },
    );

  } catch (error) {
    // A database error can arrive after the write was applied.
    const saved = await User.exists({ _id: req.userId, avatarPublicId: avatar.avatarPublicId }).catch(() => undefined);

    if (saved === null) await deleteProfileAvatar(avatar.avatarPublicId);
    
    throw error;
  }

  if (!previousUser) {
    await deleteProfileAvatar(avatar.avatarPublicId);
    throw new HttpError(404, 'User not found.', { code: ApiErrorCode.USER_NOT_FOUND });
  }

  await deleteProfileAvatar(previousUser.avatarPublicId);

  return res.json({ ...serializeUser(previousUser), ...fields, avatarUrl: avatar.avatarUrl });
};

export const getCurrentUserStats = async (req, res) => {
  const userCurrency = await User.findById(req.userId).select('preferredCurrency');

  if (!userCurrency) {
    throw new HttpError(404, 'Пользователь не найден', { code: ApiErrorCode.USER_NOT_FOUND });
  }

  const currency = SUPPORTED_CURRENCIES.includes(userCurrency.preferredCurrency)
    ? userCurrency.preferredCurrency
    : DEFAULT_CURRENCY;
  const [wishes, collectionCount] = await Promise.all([
    Wish.find({ userId: userCurrency._id }).select('prices -_id').lean(),
    Collection.countDocuments({ userId: userCurrency._id }),
  ]);

  const wishCount = wishes.length;
  const hasCompletePrices = wishes.every((wish) => Number.isFinite(wish.prices?.[currency]));
  const sum = hasCompletePrices ? wishes.reduce((total, wish) => total + wish.prices[currency], 0) : null;
  const totalPrice = Number.isFinite(sum) ? sum : null;

  return res.json({ wishCount, collectionCount, totalPrice, currency });
};
