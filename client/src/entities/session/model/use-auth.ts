import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useApiErrorMessage } from '@/shared/api';
import { showErrorToast } from '@/shared/lib/notifications';

import { endSession, getSession } from '../api/session';
import { installSessionRefresh } from '../api/session-refresh';

export const useAuth = (initialUserId?: string | null) => {
  const t = useTranslations('COMMON');
  const getApiErrorMessage = useApiErrorMessage();
  const [session, setSession] = useState<{ userId: string | null; isReady: boolean; error: boolean }>({
    userId: initialUserId ?? null,
    isReady: initialUserId !== undefined,
    error: false,
  });
  const sessionCheck = useRef<AbortController | null>(null);

  const clearSession = useCallback(() => {
    sessionCheck.current?.abort();
    setSession({ userId: null, isReady: true, error: false });
  }, []);

  const refreshSession = useCallback(async () => {
    sessionCheck.current?.abort();

    const controller = new AbortController();
    sessionCheck.current = controller;

    try {
      const userId = await getSession(controller.signal);

      if (!controller.signal.aborted) {
        setSession({ userId, isReady: true, error: false });
      }
    } catch {
      if (!controller.signal.aborted) {
        setSession((current) => ({ ...current, error: true, isReady: false }));
      }
    } finally {
      if (sessionCheck.current === controller) {
        sessionCheck.current = null;
      }
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await endSession();
      clearSession();
    } catch (error) {
      showErrorToast(getApiErrorMessage(error, t('ERROR_SIGN_OUT_FAILED')));
    }
  }, [clearSession, getApiErrorMessage, t]);

  useEffect(() => {
    const initializeSession = async () => {
      await refreshSession();
    };

    const uninstallRefresh = installSessionRefresh(clearSession);
    window.addEventListener('focus', refreshSession);

    if (initialUserId === undefined) {
      initializeSession();
    }

    return () => {
      sessionCheck.current?.abort();
      uninstallRefresh();
      window.removeEventListener('focus', refreshSession);
    };
  }, [clearSession, initialUserId, refreshSession]);

  return { ...session, logout, refreshSession };
};
