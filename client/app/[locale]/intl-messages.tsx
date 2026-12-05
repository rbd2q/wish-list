import { getMessages } from 'next-intl/server';
import type { ReactNode } from 'react';

import type { Messages } from '@/i18n/messages';

import { ScopedIntlProvider } from './scoped-intl-provider';

interface IntlMessagesProps {
  children: ReactNode;
  namespaces: readonly (keyof Messages)[];
}

export const IntlMessages = async ({ children, namespaces }: IntlMessagesProps) => {
  const messages = await getMessages();
  const routeMessages = Object.fromEntries(namespaces.map((namespace) => [namespace, messages[namespace]]));

  return <ScopedIntlProvider messages={routeMessages}>{children}</ScopedIntlProvider>;
};
