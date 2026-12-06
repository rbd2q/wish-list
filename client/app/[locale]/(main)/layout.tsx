import type { FCWithChildren } from '@/shared/lib/react';

import { AppShell } from '../app-shell';
import { getInitialSessionUserId } from '../initial-session';
import { IntlMessages } from '../intl-messages';
import { SessionProviders } from '../providers';

const MainLayout: FCWithChildren = async ({ children }) => {
  const initialUserId = await getInitialSessionUserId();

  return (
    <IntlMessages namespaces={['APP', 'API_ERRORS', 'NAVIGATION']}>
      <SessionProviders initialUserId={initialUserId}>
        <AppShell>{children}</AppShell>
      </SessionProviders>
    </IntlMessages>
  );
};

export default MainLayout;
