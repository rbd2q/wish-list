'use client';

import { useTranslations } from 'next-intl';

import { useCollection } from '@/entities/collection';
import { useApiErrorMessage } from '@/shared/api';
import { RequestError } from '@/shared/ui/request-error';

import { CollectionForm, CollectionFormHeader, CollectionFormSkeleton } from './ui';

interface CollectionFormPageProps {
  id?: string;
}

export const CollectionFormPage = ({ id }: CollectionFormPageProps) => {
  const t = useTranslations('COLLECTION_FORM');
  const getApiErrorMessage = useApiErrorMessage();
  const { data: collection, isLoading, isError, error, refetch } = useCollection(id);

  if (id && isLoading) {
    return <CollectionFormSkeleton />;
  }

  if (id && isError) {
    return <RequestError message={getApiErrorMessage(error, t('ERROR_LOAD'))} onRetry={refetch} />;
  }

  if (id && !collection) return <p role="alert">{t('UNAVAILABLE')}</p>;

  return (
    <div className="flex w-full flex-col gap-6">
      <CollectionFormHeader isEditing={!!id} />
      <CollectionForm key={id ?? 'new'} collection={id ? collection : undefined} />
    </div>
  );
};
