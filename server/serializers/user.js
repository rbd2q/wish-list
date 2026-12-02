import { DEFAULT_CURRENCY, SUPPORTED_CURRENCIES } from '../constants/currencies.js';

export const serializeUser = (user) => ({
  id: user._id.toString(),
  email: user.email,
  name: user.name,
  preferredCurrency: SUPPORTED_CURRENCIES.includes(user.preferredCurrency) ? user.preferredCurrency : DEFAULT_CURRENCY,
  avatarUrl: user.avatarUrl,
  birthDate: user.birthDate,
  phone: user.phone,
  wishes: user.wishes.map((wishId) => wishId.toString()),
});
