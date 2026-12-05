import type { Locale } from '@/shared/config/locale';

import type englishMessages from '../../messages/en';

export type Messages = typeof englishMessages;

const messageLoaders = {
  en: () => import('../../messages/en'),
  ru: () => import('../../messages/ru'),
} satisfies Record<Locale, () => Promise<{ default: Messages }>>;

export const loadMessages = async (locale: Locale): Promise<Messages> => (await messageLoaders[locale]()).default;
