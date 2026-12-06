'use client';

import { Lightbulb, LogIn, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ChangeEvent, useContext, useState } from 'react';

import { AuthContext } from '@/entities/session';
import { navigationConfig } from '@/shared/config/navigation';
import { ButtonLink } from '@/shared/ui/button-link';
import { Input } from '@/shared/ui/input';
import { LanguageSwitcher } from '@/shared/ui/language-switcher';

import { IdeasContent } from './ui';

export const IdeasPage = () => {
  const t = useTranslations('IDEAS');

  const { isAuthenticated, isReady } = useContext(AuthContext);
  const [search, setSearch] = useState('');

  const showGuestControls = isReady && !isAuthenticated;

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleClearSearch = () => {
    setSearch('');
  };

  return (
    <div className="flex w-full flex-1 flex-col gap-6">
      <header className="-mt-8 w-[100cqw] self-center border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-[1200px] space-y-5 px-5 py-5 md:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb size={21} aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-2xl font-semibold md:text-3xl">{t('TITLE')}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{t('DESCRIPTION')}</p>
              </div>
            </div>
            {showGuestControls ? (
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ButtonLink href={navigationConfig.auth}>
                  <LogIn size={18} aria-hidden="true" />
                  {t('LINK_SIGN_IN')}
                </ButtonLink>
              </div>
            ) : null}
          </div>
          <div className="max-w-xl">
            <Input
              type="search"
              aria-label={t('SEARCH_ARIA_LABEL')}
              placeholder={t('SEARCH_PLACEHOLDER')}
              value={search}
              onChange={handleSearchChange}
              startContent={<Search size={18} aria-hidden="true" />}
            />
          </div>
        </div>
      </header>
      <IdeasContent search={search} onClearSearch={handleClearSearch} />
    </div>
  );
};
