import type { FCWithChildren } from '@/shared/lib/react';

import { AppShell } from '../app-shell';
import { IntlMessages } from '../intl-messages';
import { SessionProviders } from '../providers';

const MainLayout: FCWithChildren = ({ children }) => (
  <IntlMessages namespaces={['APP', 'API_ERRORS', 'NAVIGATION']}>
    <SessionProviders>
      <AppShell>{children}</AppShell>
    </SessionProviders>
  </IntlMessages>
);

export default MainLayout;
