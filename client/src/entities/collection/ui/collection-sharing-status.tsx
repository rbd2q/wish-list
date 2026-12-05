import clsx from 'clsx';
import { Link2, LockKeyhole } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CollectionSharingStatusProps {
  isShared: boolean;
}

export const CollectionSharingStatus = ({ isShared }: CollectionSharingStatusProps) => {
  const t = useTranslations('COLLECTION_ENTITY');
  const Icon = isShared ? Link2 : LockKeyhole;

  return (
    <span
      className={clsx(
        'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        isShared ? 'bg-secondary text-primary' : 'bg-surface-secondary text-muted-foreground',
      )}>
      <Icon className="size-3.5" aria-hidden="true" />
      {isShared ? t('SHARED') : t('PRIVATE')}
    </span>
  );
};
