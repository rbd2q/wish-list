import type { FCWithChildren } from '@/shared/lib/react';

import { QueryCacheProvider } from '../session-query-provider';

const AuthLayout: FCWithChildren = ({ children }) => <QueryCacheProvider>{children}</QueryCacheProvider>;

export default AuthLayout;
