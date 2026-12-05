import { yupResolver } from '@hookform/resolvers/yup';
import { noop } from 'lodash';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { WishListItemType, WishPriority } from '@/entities/wish';
import { CURRENCY_OPTIONS, CurrencyEnum } from '@/shared/lib/currency';
import { Button } from '@/shared/ui/button';
import { FormCheckbox } from '@/shared/ui/form-checkbox';
import { FormField } from '@/shared/ui/form-field';
import { FormInput } from '@/shared/ui/form-input';
import { FormSelect } from '@/shared/ui/form-select';
import { FormTextarea } from '@/shared/ui/form-textarea';

import { useParseLink, useSaveWish } from '../../api';
import { applyParsedWish, createWishSchema, type WishFormValues } from '../../model';
import { CollectionsField } from './collections-field';
import { PhotoEditor } from './photo-editor';
import { PriorityField } from './priority-field';
import { WishPreview } from './wish-preview';

interface AddItemFormProps {
  onBack: () => void;
  preferredCurrency: CurrencyEnum;
  wish?: WishListItemType;
  collectionId?: string;
}

export const AddItemForm = ({ onBack, preferredCurrency, wish, collectionId }: AddItemFormProps) => {
  const t = useTranslations('WISH_FORM');
  const tValidation = useTranslations('WISH_FORM.VALIDATION');

  const { mutateAsync: saveWish, isPending: isSaving } = useSaveWish(wish?.id);
  const { mutateAsync: parseLink, isPending: isParsing } = useParseLink();

  const [images, setImages] = useState<string[]>([]);
  const savedPrice = wish?.prices?.[wish.primaryCurrency];
  const resolver = useMemo(() => yupResolver(createWishSchema(tValidation)), [tValidation]);
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    getFieldState,
    trigger,
    formState: { isSubmitting },
  } = useForm<WishFormValues>({
    resolver,
    defaultValues: {
      priority: wish?.priority ?? WishPriority.MEDIUM,
      title: wish?.title ?? '',
      price: savedPrice?.toString() ?? '',
      primaryCurrency: wish?.primaryCurrency ?? preferredCurrency,
      description: wish?.description ?? '',
      url: wish?.url ?? '',
      photos: (wish?.imageUrls ?? []).map((src) => ({ id: src, src })),
      isHidden: wish?.isHidden ?? false,
      collectionIds: wish?.collectionIds ?? (collectionId ? [collectionId] : []),
    },
  });

  const { title, price, primaryCurrency, photos, description, priority } = useWatch({ control });
  const preview = photos?.[0]?.src;
  const isPending = isSubmitting || isSaving || isParsing;

  const handleSave = async (values: WishFormValues) => {
    try {
      await saveWish(values);
      onBack();
    } catch {
      noop();
    }
  };

  const handleParse = async () => {
    if (!(await trigger('url')) || !getValues('url')) return;

    const before = getValues();

    try {
      const data = await parseLink(before.url);

      if (getValues('url') !== before.url) return;

      setImages(applyParsedWish({ getValues, getFieldState, setValue }, before, data));
    } catch {
      noop();
    }
  };

  return (
    <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <form
        onSubmit={handleSubmit(handleSave)}
        noValidate
        className="min-w-0 rounded-2xl border border-border bg-surface p-5 md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">{t(wish ? 'EDIT_TITLE' : 'ADD_TITLE')}</h1>
          <Button type="button" variant="secondary" onPress={onBack}>
            {t('BUTTON_CANCEL')}
          </Button>
        </div>
        <FormField htmlFor="url" label={t('PRODUCT_URL_LABEL')}>
          <FormInput id="url" name="url" placeholder="https://…" control={control} />
        </FormField>
        <Button type="button" variant="secondary" onPress={handleParse} isDisabled={isPending}>
          {t('BUTTON_AUTOFILL')}
        </Button>
        <p className="my-4 text-sm text-muted-foreground">{t('AUTOFILL_HINT')}</p>
        <FormField htmlFor="title" label={t('TITLE_LABEL')} required>
          <FormInput id="title" name="title" control={control} />
        </FormField>
        <FormField htmlFor="description" label={t('DESCRIPTION_LABEL')}>
          <FormTextarea id="description" name="description" control={control} />
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField htmlFor="price" label={t('PRICE_LABEL')}>
            <FormInput id="price" name="price" inputMode="decimal" control={control} />
          </FormField>
          <FormField htmlFor="currency" label={t('CURRENCY_LABEL')} required>
            <FormSelect id="currency" name="primaryCurrency" control={control} options={CURRENCY_OPTIONS} />
          </FormField>
        </div>
        <PhotoEditor control={control} candidates={images} isDisabled={isPending} />
        <PriorityField control={control} />
        <CollectionsField control={control} />
        <FormCheckbox name="isHidden" control={control} label={t('HIDE_FROM_OTHERS_LABEL')} />
        <Button className="mt-6" type="submit" isDisabled={isPending} isPending={isPending}>
          {t(isSaving ? 'BUTTON_SAVING' : wish ? 'BUTTON_SAVE' : 'BUTTON_ADD_WISH')}
        </Button>
      </form>
      <WishPreview
        imageUrl={preview}
        title={title}
        price={price}
        currency={primaryCurrency}
        priority={priority}
        description={description}
      />
    </div>
  );
};
