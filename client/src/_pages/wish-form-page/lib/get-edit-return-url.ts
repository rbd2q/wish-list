import { isLocale } from '@/shared/config/locale';

export const getEditReturnUrl = (from: string | null, origin: string) => {
  if (!from?.startsWith('/') || from.startsWith('//')) return;

  try {
    const url = new URL(from, origin);

    if (url.origin !== origin) return;

    const [, locale] = url.pathname.split('/', 2);
    const pathname = isLocale(locale) ? url.pathname.slice(locale.length + 1) || '/' : url.pathname;

    if (pathname.startsWith('//')) return;

    return `${pathname}${url.search}${url.hash}`;
  } catch {
    return;
  }
};
