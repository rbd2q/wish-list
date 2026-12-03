'use client';

import { FCWithChildren } from '@/shared/lib/react';

import { AuthContextProvider } from './auth-provider';
import { SessionQueryProvider } from './session-query-provider';

export const AccountProviders: FCWithChildren = ({ children }) => (
  <AuthContextProvider>
    <SessionQueryProvider>{children}</SessionQueryProvider>
  </AuthContextProvider>
);
