import { useTranslations } from 'next-intl';
import type { Control } from 'react-hook-form';

import type { WishFormValues } from '../../model';
import { FormCollectionOptions } from './form-collection-options';

interface CollectionsFieldProps {
  control: Control<WishFormValues>;
}

export const CollectionsField = ({ control }: CollectionsFieldProps) => {
  const t = useTranslations('WISH_FORM');

  return (
    <fieldset className="my-5 min-w-0">
      <legend className="mb-2 font-medium">{t('COLLECTIONS_LABEL')}</legend>
      <FormCollectionOptions control={control} />
    </fieldset>
  );
};
