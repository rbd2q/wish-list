import { times } from 'lodash';
import { useTranslations } from 'next-intl';

export const SharedWishlistSkeleton = () => {
  const t = useTranslations('SHARED_WISHLIST');

  return (
    <div className="space-y-6">
      <span className="sr-only">{t('LOADING')}</span>
      <div className="h-40 rounded-3xl bg-surface-secondary motion-safe:animate-pulse" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {times(3, (index) => (
          <div key={index} className="h-72 rounded-2xl bg-surface-secondary motion-safe:animate-pulse" />
        ))}
      </div>
    </div>
  );
};
