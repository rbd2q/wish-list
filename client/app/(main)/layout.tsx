import type { FCWithChildren } from '@/shared/lib/react';

import { AppShell } from '../app-shell';
import { SessionProviders } from '../providers';

const MainLayout: FCWithChildren = ({ children }) => (
  <SessionProviders>
    <AppShell>{children}</AppShell>
  </SessionProviders>
);

export default MainLayout;
