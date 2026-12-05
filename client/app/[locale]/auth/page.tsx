import { Suspense } from 'react';

import { AuthPage } from '@/_pages/auth-page';

import { localizedMetadata } from '../localized-metadata';
import { SessionLoading } from '../session-loading';

export const generateMetadata = localizedMetadata('AUTH');

const AuthRoute = () => (
  <Suspense fallback={<SessionLoading />}>
    <AuthPage />
  </Suspense>
);

export default AuthRoute;
