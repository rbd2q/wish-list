import { useFormatter, useTranslations } from 'next-intl';

interface CollectionStatsProps {
  wishCount: number;
  total?: string;
  highPriorityCount?: number;
}

export const CollectionStats = ({ wishCount, total, highPriorityCount }: CollectionStatsProps) => {
  const t = useTranslations('COLLECTION_DETAILS');
  const tCollection = useTranslations('COLLECTION_ENTITY');
  const format = useFormatter();

  const priorityCountLabel = highPriorityCount === undefined ? '—' : format.number(highPriorityCount);

  return (
    <div
      className="mt-2 grid grid-cols-[auto_auto] justify-start gap-x-4 gap-y-1 text-xs leading-4 text-muted-foreground sm:flex sm:flex-wrap"
      role="status">
      <div className="min-h-4">{tCollection('ITEM_COUNT', { count: wishCount })}</div>
      <div className="min-h-4">
        {t.rich('STAT_TOTAL', {
          total: total ?? '—',
          value: (chunks) => <strong className="font-medium text-foreground">{chunks}</strong>,
        })}
      </div>
      <div className="min-h-4">
        {t.rich('STAT_HIGH_PRIORITY', {
          count: priorityCountLabel,
          value: (chunks) => <strong className="font-medium text-foreground">{chunks}</strong>,
        })}
      </div>
    </div>
  );
};
