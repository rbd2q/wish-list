import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { WishlistSection } from '../../enums';

interface WishlistStatusProps {
  section: WishlistSection;
  onSectionChange: (section: WishlistSection) => void;
  activeCount: number;
  completedCount: number;
  isUnavailable: boolean;
}

export const WishlistStatus = ({
  section,
  onSectionChange,
  activeCount,
  completedCount,
  isUnavailable,
}: WishlistStatusProps) => {
  const t = useTranslations('WISHLIST');

  const labels = {
    [WishlistSection.ACTIVE]: isUnavailable ? t('BUTTON_ACTIVE') : t('BUTTON_ACTIVE_COUNT', { count: activeCount }),
    [WishlistSection.COMPLETED]: isUnavailable
      ? t('BUTTON_COMPLETED')
      : t('BUTTON_COMPLETED_COUNT', { count: completedCount }),
  };

  return (
    <div className="flex w-fit gap-1 rounded-xl bg-surface-secondary p-1" aria-label={t('STATUS_ARIA_LABEL')}>
      {Object.values(WishlistSection).map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={section === value}
          onClick={() => onSectionChange(value)}
          className={clsx(
            'min-h-10 rounded-lg px-4 text-sm',
            section === value ? 'bg-surface font-medium shadow-sm' : 'text-muted-foreground',
          )}>
          {labels[value]}
        </button>
      ))}
    </div>
  );
};
