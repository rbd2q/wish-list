import { Heart, Layers, Pencil, TrendingUp } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';

import type { UserResource } from '@/entities/session';
import { UserAvatar } from '@/entities/user';
import { Link } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';

interface ProfileHeaderProps {
  user: UserResource;
  wishCount: number;
  collectionCount: number;
  total?: string;
}

export const ProfileHeader = ({ user, wishCount, collectionCount, total }: ProfileHeaderProps) => {
  const t = useTranslations('PROFILE');
  const { number } = useFormatter();

  const name = user.name?.trim();
  const displayName = name || user.email;

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-8 md:px-8">
        <h1 className="sr-only">{t('TITLE')}</h1>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <UserAvatar user={user} className="size-20 sm:size-24 sm:text-3xl" />
            <div className="min-w-0">
              <h2 className="text-xl font-semibold wrap-anywhere sm:text-2xl">{displayName}</h2>
              {name ? <p className="mt-1 text-sm text-muted-foreground wrap-anywhere">{user.email}</p> : null}
            </div>
          </div>
          <Link
            href={navigationConfig.editProfile}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium hover:bg-primary/10">
            <Pencil aria-hidden="true" size={16} />
            {t('LINK_EDIT_PROFILE')}
          </Link>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="relative rounded-2xl bg-primary/5 p-4 pl-12">
            <dt className="text-xs text-muted-foreground">
              <Heart className="absolute left-4 top-5 size-5 text-primary" aria-hidden="true" />
              {t('WISH_COUNT_LABEL')}
            </dt>
            <dd className="mt-1 text-xl font-semibold">{number(wishCount)}</dd>
          </div>
          <div className="relative rounded-2xl bg-sky-50 p-4 pl-12">
            <dt className="text-xs text-muted-foreground">
              <Layers className="absolute left-4 top-5 size-5 text-sky-600" aria-hidden="true" />
              {t('COLLECTION_COUNT_LABEL')}
            </dt>
            <dd className="mt-1 text-xl font-semibold">{number(collectionCount)}</dd>
          </div>
          <div className="relative col-span-2 min-w-0 rounded-2xl bg-amber-50 p-4 pl-12 sm:col-span-1">
            <dt className="text-xs text-muted-foreground">
              <TrendingUp className="absolute left-4 top-5 size-5 text-amber-600" aria-hidden="true" />
              {t('TOTAL_VALUE_LABEL')}
            </dt>
            <dd className="mt-1 text-xl font-semibold wrap-anywhere">{total ?? '—'}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
};
