'use client';

import { isAxiosError } from 'axios';
import { useMessages, useTranslations } from 'next-intl';
import { useCallback } from 'react';

export const useApiErrorMessage = () => {
  const t = useTranslations('API_ERRORS');
  const { API_ERRORS: messages } = useMessages();

  return useCallback(
    (error: unknown, fallback: string): string => {
      const data: unknown = isAxiosError(error) ? error.response?.data : undefined;
      const code: unknown =
        data && typeof data === 'object' ? Object.getOwnPropertyDescriptor(data, 'code')?.value : undefined;

      if (typeof code !== 'string' || !messages || !Object.hasOwn(messages, code)) {
        return fallback;
      }

      return t(code as keyof typeof messages);
    },
    [messages, t],
  );
};
