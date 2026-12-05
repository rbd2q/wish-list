import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { type Control, useController } from 'react-hook-form';

import { CollectionOptions, useMyCollections } from '@/entities/collection';
import { FormError } from '@/shared/ui/form-error';
import { RequestError } from '@/shared/ui/request-error';

import type { WishFormValues } from '../../model';

interface FormCollectionOptionsProps {
  control: Control<WishFormValues>;
}

export const FormCollectionOptions = ({ control }: FormCollectionOptionsProps) => {
  const t = useTranslations('WISH_FORM');
  const tCollection = useTranslations('COLLECTION_ENTITY');

  const errorId = useId();
  const { data: collections = [], isLoading, isError, refetch } = useMyCollections();
  const {
    field: { name, value, onChange, onBlur, ref },
    fieldState: { error },
  } = useController({ name: 'collectionIds', control });

  const handleRetry = () => {
    refetch();
  };

  if (isLoading) {
    return <p role="status">{tCollection('LOADING')}</p>;
  }

  if (isError) {
    return <RequestError message={tCollection('ERROR_LOAD_ALL')} onRetry={handleRetry} />;
  }

  if (!collections.length) {
    return <p>{t('COLLECTIONS_EMPTY')}</p>;
  }

  return (
    <div>
      <CollectionOptions
        collections={collections}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        inputRef={ref}
        isInvalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <FormError id={errorId}>{error.message}</FormError>}
    </div>
  );
};
