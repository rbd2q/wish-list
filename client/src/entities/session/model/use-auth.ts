import { useCallback, useEffect, useRef, useState } from 'react';

import { getApiErrorMessage } from '@/shared/api';
import { showErrorToast } from '@/shared/lib/notifications';

import { endSession, getSession } from '../api/session';
import { installSessionRefresh } from '../api/session-refresh';

export const useAuth = () => {
  const [session, setSession] = useState<{ userId: string | null; isReady: boolean; error: boolean }>({
    userId: null,
    isReady: false,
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
      showErrorToast(getApiErrorMessage(error, 'Unable to sign out. Please try again.'));
    }
  }, [clearSession]);

  useEffect(() => {
    const initializeSession = async () => {
      await refreshSession();
    };

    const uninstallRefresh = installSessionRefresh(clearSession);
    window.addEventListener('focus', refreshSession);
    initializeSession();

    return () => {
      sessionCheck.current?.abort();
      uninstallRefresh();
      window.removeEventListener('focus', refreshSession);
    };
  }, [clearSession, refreshSession]);

  return { ...session, logout, refreshSession };
};
