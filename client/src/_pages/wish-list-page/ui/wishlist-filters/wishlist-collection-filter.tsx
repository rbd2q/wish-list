import { useTranslations } from 'next-intl';

import { CollectionOptions, useMyCollections } from '@/entities/collection';
import { RequestError } from '@/shared/ui/request-error';

interface WishlistCollectionFilterProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export const WishlistCollectionFilter = ({ value, onChange }: WishlistCollectionFilterProps) => {
  const t = useTranslations('COLLECTION_ENTITY');

  const { data: collections = [], isLoading, isError, refetch } = useMyCollections();

  if (isLoading) {
    return <p role="status">{t('LOADING')}</p>;
  }

  if (isError) {
    return <RequestError message={t('ERROR_LOAD_ALL')} onRetry={refetch} />;
  }

  return <CollectionOptions collections={collections} value={value} onChange={onChange} />;
};
