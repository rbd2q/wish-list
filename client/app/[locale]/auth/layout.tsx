import type { FCWithChildren } from '@/shared/lib/react';

import { IntlMessages } from '../intl-messages';
import { QueryCacheProvider } from '../session-query-provider';

const AuthLayout: FCWithChildren = ({ children }) => (
  <IntlMessages namespaces={['APP', 'API_ERRORS', 'AUTH', 'PROFILE_PHOTO']}>
    <QueryCacheProvider>{children}</QueryCacheProvider>
  </IntlMessages>
);

export default AuthLayout;
