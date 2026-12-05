'use client';

import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const SessionLoading = () => {
  const t = useTranslations('APP');

  return (
    <div role="status" className="flex min-h-dvh items-center justify-center bg-background">
      <LoaderCircle aria-hidden="true" className="size-10 animate-spin text-primary motion-reduce:animate-none" />
      <span className="sr-only">{t('LOADING_SESSION')}</span>
    </div>
  );
};
