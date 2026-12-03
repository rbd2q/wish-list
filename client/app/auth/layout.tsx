import type { FCWithChildren } from '@/shared/lib/react';

import { AccountProviders } from '../providers';

const AuthLayout: FCWithChildren = ({ children }) => <AccountProviders>{children}</AccountProviders>;

export default AuthLayout;
