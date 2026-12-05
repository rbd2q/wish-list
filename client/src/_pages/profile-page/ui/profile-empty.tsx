import { Heart, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { navigationConfig } from '@/shared/config/navigation';
import { ButtonLink } from '@/shared/ui/button-link';

export const ProfileEmpty = () => {
  const t = useTranslations('PROFILE');

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-5 py-12 text-center">
      <Heart className="size-10 text-primary" aria-hidden="true" />
      <h3 className="text-xl font-semibold">{t('EMPTY_TITLE')}</h3>
      <p className="max-w-md text-sm text-muted-foreground">{t('EMPTY_DESCRIPTION')}</p>
      <ButtonLink href={navigationConfig.addWish}>
        <Plus className="size-4" aria-hidden="true" />
        {t('LINK_ADD_WISH')}
      </ButtonLink>
    </div>
  );
};
