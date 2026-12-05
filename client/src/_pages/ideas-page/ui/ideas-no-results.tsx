import { SearchX } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/shared/ui/button';

interface IdeasNoResultsProps {
  onClearSearch: () => void;
}

export const IdeasNoResults = ({ onClearSearch }: IdeasNoResultsProps) => {
  const t = useTranslations('IDEAS');

  return (
    <div role="status" className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
      <SearchX className="mx-auto mb-4 text-muted-foreground" size={32} aria-hidden="true" />
      <h2 className="text-lg font-semibold">{t('NO_RESULTS_TITLE')}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t('NO_RESULTS_DESCRIPTION')}</p>
      <Button className="mt-5" variant="secondary" onPress={onClearSearch}>
        {t('BUTTON_CLEAR_SEARCH')}
      </Button>
    </div>
  );
};
