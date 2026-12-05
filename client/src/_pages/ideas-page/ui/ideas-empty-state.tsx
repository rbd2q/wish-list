import { Lightbulb } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const IdeasEmptyState = () => {
  const t = useTranslations('IDEAS');

  return (
    <div role="status" className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
      <Lightbulb className="mx-auto mb-4 text-muted-foreground" size={32} aria-hidden="true" />
      <h2 className="text-lg font-semibold">{t('EMPTY_TITLE')}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t('EMPTY_DESCRIPTION')}</p>
    </div>
  );
};
