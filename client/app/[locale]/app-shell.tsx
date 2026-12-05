'use client';

import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';

import { AuthContext } from '@/entities/session';
import type { FCWithChildren } from '@/shared/lib/react';
import { Container } from '@/shared/ui/container';
import { Navigation } from '@/widgets/navigation';

export const AppShell: FCWithChildren = ({ children }) => {
  const t = useTranslations('APP');
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className={clsx('flex min-h-dvh flex-col', isAuthenticated && 'md:grid md:grid-cols-[248px_minmax(0,1fr)]')}>
      <a
        className="fixed top-3 left-3 z-20 -translate-y-[calc(100%+16px)] rounded-xl bg-primary px-4 py-3 text-primary-foreground focus:translate-y-0"
        href="#main-content">
        {t('LINK_SKIP_TO_CONTENT')}
      </a>
      {isAuthenticated ? <Navigation /> : null}
      <main id="main-content" className="@container/main flex min-w-0 flex-1 flex-col wrap-anywhere" tabIndex={-1}>
        <Container>{children}</Container>
      </main>
    </div>
  );
};
