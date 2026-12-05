import { useTranslations } from 'next-intl';
import { Fragment, useMemo } from 'react';

import { useCurrentUser } from '@/entities/session';
import { useGetIdeas } from '@/entities/wish';
import { RequestError } from '@/shared/ui/request-error';

import { IdeasEmptyState } from './ideas-empty-state';
import { IdeasGrid } from './ideas-grid';
import { IdeasNoResults } from './ideas-no-results';
import { IdeasSkeleton } from './ideas-skeleton';

interface IdeasContentProps {
  search: string;
  onClearSearch: () => void;
}

export const IdeasContent = ({ search, onClearSearch }: IdeasContentProps) => {
  const t = useTranslations('IDEAS');

  const { data, isLoading, isError, refetch } = useGetIdeas();
  const { data: user } = useCurrentUser();

  const preferredCurrency = user?.preferredCurrency;
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const items = useMemo(
    () => data?.filter((item) => item.title.toLocaleLowerCase().includes(normalizedSearch)) ?? [],
    [data, normalizedSearch],
  );

  const handleRetry = () => {
    refetch();
  };

  if (isLoading) {
    return <IdeasSkeleton />;
  }

  if (isError) {
    return <RequestError message={t('LOAD_FAILED')} onRetry={handleRetry} />;
  }

  if (!data?.length) {
    return <IdeasEmptyState />;
  }

  if (!items.length) {
    return <IdeasNoResults onClearSearch={onClearSearch} />;
  }

  return (
    <Fragment>
      <p role="status" className="sr-only">
        {t('RESULT_COUNT', { count: items.length })}
      </p>
      <IdeasGrid items={items} preferredCurrency={preferredCurrency} />
    </Fragment>
  );
};
