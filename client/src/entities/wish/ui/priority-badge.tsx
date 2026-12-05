import clsx from 'clsx';
import { useTranslations } from 'next-intl';

import { WishPriority } from '../model';

interface PriorityBadgeProps {
  priority: WishPriority;
  className?: string;
}

const priorityBadges = {
  [WishPriority.LOW]: { label: 'PRIORITY_LOW_BADGE', className: 'bg-slate-100 text-slate-700' },
  [WishPriority.MEDIUM]: { label: 'PRIORITY_MEDIUM_BADGE', className: 'bg-amber-100 text-amber-800' },
  [WishPriority.HIGH]: { label: 'PRIORITY_HIGH_BADGE', className: 'bg-rose-100 text-rose-800' },
} as const;

export const PriorityBadge = ({ priority, className }: PriorityBadgeProps) => {
  const t = useTranslations('WISH');

  const { label, className: colorClassName } = priorityBadges[priority];

  return (
    <span className={clsx('inline-flex rounded-full px-3 py-1 text-xs font-medium', colorClassName, className)}>
      {t(label)}
    </span>
  );
};
