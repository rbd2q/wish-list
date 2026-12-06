'use client';

import { useMemo } from 'react';

import { AuthContext, useAuth } from '@/entities/session';
import type { FCWithChildren } from '@/shared/lib/react';

import { SessionQueryProvider } from './session-query-provider';

interface SessionProvidersProps {
  initialUserId: string | null | undefined;
}

export const SessionProviders: FCWithChildren<SessionProvidersProps> = ({ children, initialUserId }) => {
  const { userId, logout, isReady, error, refreshSession } = useAuth(initialUserId);

  const isAuthenticated = isReady && !!userId;
  const value = useMemo(
    () => ({ userId, logout, isAuthenticated, isReady, error, refreshSession }),
    [userId, logout, isAuthenticated, isReady, error, refreshSession],
  );

  return (
    <AuthContext.Provider value={value}>
      <SessionQueryProvider>{children}</SessionQueryProvider>
    </AuthContext.Provider>
  );
};
