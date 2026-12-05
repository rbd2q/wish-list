'use client';

import { I18nProvider } from '@heroui/react';
import { NextIntlClientProvider, useLocale, useMessages } from 'next-intl';
import type { ReactNode } from 'react';

import type { Messages } from '@/i18n/messages';
import type { FCWithChildren } from '@/shared/lib/react';

interface ScopedIntlProviderProps {
  children: ReactNode;
  messages: Partial<Messages>;
}

export const ScopedIntlProvider = ({ children, messages }: ScopedIntlProviderProps) => {
  const locale = useLocale();
  const parentMessages = useMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={{ ...parentMessages, ...messages }}>
      {children}
    </NextIntlClientProvider>
  );
};

export const IntlUiProvider: FCWithChildren = ({ children }) => {
  const locale = useLocale();

  return <I18nProvider locale={locale}>{children}</I18nProvider>;
};
