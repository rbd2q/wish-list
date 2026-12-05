import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import type { Messages } from '@/i18n/messages';

export const localizedMetadata =
  (key: keyof Messages['METADATA'], metadata: Metadata = {}) =>
  async (): Promise<Metadata> => {
    const t = await getTranslations('METADATA');

    return { ...metadata, title: t(key) };
  };
