import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthPage } from '@/_pages/auth-page';

import { SessionLoading } from '../session-loading';

export const metadata: Metadata = {
  title: 'Welcome',
};

const AuthRoute = () => (
  <Suspense fallback={<SessionLoading />}>
    <AuthPage />
  </Suspense>
);

export default AuthRoute;
