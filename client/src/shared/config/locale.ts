export const localeOptions = [
  { value: 'en', name: 'English' },
  { value: 'ru', name: 'Русский' },
] as const;

export type Locale = (typeof localeOptions)[number]['value'];

export const defaultLocale: Locale = 'en';
export const localeCookieName = 'WISHLY_LOCALE';

export const isLocale = (locale: unknown): locale is Locale => localeOptions.some(({ value }) => value === locale);
