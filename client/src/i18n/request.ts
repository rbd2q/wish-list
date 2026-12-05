import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';
import { getRequestConfig } from 'next-intl/server';

import { isLocale } from '@/shared/config/locale';

import { loadMessages } from './messages';

export default getRequestConfig(async ({ locale }) => {
  const activeLocale = locale ?? (await rootParams.locale());

  if (!isLocale(activeLocale)) notFound();

  return { locale: activeLocale, messages: await loadMessages(activeLocale) };
});
