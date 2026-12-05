import { useLocale, useTranslations } from 'next-intl';

import { formatDate } from '@/shared/lib/date';

interface WishAddedDateProps {
  date: Date;
}

export const WishAddedDate = ({ date }: WishAddedDateProps) => {
  const t = useTranslations('WISH_DETAILS');
  const locale = useLocale();

  const addedDate = new Date(date);
  const isValidDate = !Number.isNaN(addedDate.getTime());

  if (!isValidDate) {
    return null;
  }

  return (
    <p className="text-xs text-muted-foreground">
      {t.rich('ADDED_ON', {
        date: () => <time dateTime={addedDate.toISOString()}>{formatDate(addedDate, locale)}</time>,
      })}
    </p>
  );
};
