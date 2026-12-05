'use client';

import { useIsMutating } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { navigationConfig } from '@/shared/config/navigation';
import { Brand } from '@/shared/ui/brand';
import { LanguageSwitcher } from '@/shared/ui/language-switcher';

import { AUTH_MUTATION_KEYS } from '../../api';
import { AuthIntro } from '../auth-intro';
import { SignInForm } from '../sign-in-form';
import { SignUpForm } from '../sign-up-form';

export const AuthorizationForm = () => {
  const t = useTranslations('AUTH');
  const [hasAccount, setHasAccount] = useState(true);
  const isSubmitting = useIsMutating({ mutationKey: AUTH_MUTATION_KEYS.all }) > 0;

  const handleToggleForm = () => setHasAccount((current) => !current);

  return (
    <div className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-10">
      <AuthIntro />

      <section className="mx-auto w-full max-w-lg rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 md:justify-end">
          <div className="md:hidden">
            <Brand href={navigationConfig.home} />
          </div>
          <LanguageSwitcher />
        </div>
        {hasAccount ? <SignInForm /> : <SignUpForm />}
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-center text-sm text-muted-foreground">
          <span>{hasAccount ? t('QUESTION_NO_ACCOUNT') : t('QUESTION_HAS_ACCOUNT')}</span>
          <button
            type="button"
            className="rounded text-primary font-medium hover:text-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting}
            onClick={handleToggleForm}>
            {hasAccount ? t('BUTTON_OPEN_SIGN_UP') : t('BUTTON_OPEN_SIGN_IN')}
          </button>
        </p>
      </section>
    </div>
  );
};
