import type { FCWithChildren } from '@/shared/lib/react';

import { RequireAuth } from './require-auth';

const PrivateLayout: FCWithChildren = ({ children }) => <RequireAuth>{children}</RequireAuth>;

export default PrivateLayout;
