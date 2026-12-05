'use client';

import { useTranslations } from 'next-intl';
import { useContext, useEffect } from 'react';

import { AuthContext } from '@/entities/session';
import { useRouter } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import type { FCWithChildren } from '@/shared/lib/react';
import { RequestError } from '@/shared/ui/request-error';

import { SessionLoading } from '../../session-loading';

export const RequireAuth: FCWithChildren = ({ children }) => {
  const t = useTranslations('APP');
  const { replace } = useRouter();
  const { isAuthenticated, isReady, error, refreshSession } = useContext(AuthContext);

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      replace(navigationConfig.auth);
    }
  }, [isAuthenticated, isReady, replace]);

  if (error) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <RequestError message={t('ERROR_SESSION_CHECK')} onRetry={refreshSession} />
      </div>
    );
  }

  return isAuthenticated ? children : <SessionLoading />;
};
