import { Skeleton } from '@heroui/react';
import { useTranslations } from 'next-intl';

export const EditProfileSkeleton = () => {
  const t = useTranslations('PROFILE');

  return (
    <div className="space-y-4" role="status">
      <span className="sr-only">{t('LOADING')}</span>
      <Skeleton className="h-[166px] rounded-2xl sm:h-[186px] motion-reduce:animate-none" />
      <Skeleton className="h-[245px] rounded-2xl motion-reduce:animate-none" />
    </div>
  );
};
