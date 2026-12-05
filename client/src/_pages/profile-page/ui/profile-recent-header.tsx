import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';

export const ProfileRecentHeader = () => {
  const t = useTranslations('PROFILE');

  return (
    <div className="flex items-center justify-between gap-4">
      <h2 id="recent-wishes-heading" className="text-xl font-semibold">
        {t('RECENT_TITLE')}
      </h2>
      <Link
        href={navigationConfig.wishlist}
        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
        {t('LINK_VIEW_ALL_WISHES')}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
};
