import { defineRouting } from 'next-intl/routing';

import { defaultLocale, localeCookieName, localeOptions } from '@/shared/config/locale';

const localeCookieMaxAge = 60 * 60 * 24 * 365;

export const routing = defineRouting({
  locales: localeOptions.map(({ value }) => value),
  defaultLocale,
  localePrefix: 'always',
  localeCookie: {
    name: localeCookieName,
    maxAge: localeCookieMaxAge,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  },
});
