'use client';

import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useCurrentUser } from '@/entities/session';
import { Link } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import { RequestError } from '@/shared/ui/request-error';

import { EditProfileForm, EditProfileSkeleton } from './ui';

export const EditProfilePage = () => {
  const t = useTranslations('PROFILE.EDIT');
  const tCommon = useTranslations('COMMON');
  const { data: user, isLoading, refetch } = useCurrentUser();

  return (
    <div className="w-full max-w-[608px] space-y-5">
      <Link
        href={navigationConfig.profile}
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" size={16} />
        {t('LINK_BACK')}
      </Link>
      <h1 className="text-2xl font-semibold">{t('TITLE')}</h1>
      {isLoading ? (
        <EditProfileSkeleton />
      ) : user ? (
        <EditProfileForm key={user.id} user={user} />
      ) : (
        <RequestError message={tCommon('ERROR_LOAD_PROFILE')} onRetry={refetch} />
      )}
    </div>
  );
};
