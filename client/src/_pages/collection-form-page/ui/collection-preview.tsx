import { useTranslations } from 'next-intl';
import { type Control, useWatch } from 'react-hook-form';

import {
  type Collection,
  CollectionCard,
  CollectionColor,
  CollectionIcon,
  type CollectionValues,
} from '@/entities/collection';

interface CollectionPreviewProps {
  control: Control<CollectionValues>;
  collection?: Collection;
}

export const CollectionPreview = ({ control, collection }: CollectionPreviewProps) => {
  const t = useTranslations('COLLECTION_FORM');
  const { name, description, icon, color } = useWatch({ control });

  const preview = {
    name: name?.trim() || t('PREVIEW_NAME'),
    description: description?.trim() || t('PREVIEW_DESCRIPTION'),
    icon: icon ?? CollectionIcon.HOUSE,
    color: color ?? CollectionColor.EMERALD,
    wishCount: collection?.wishCount ?? 0,
    previewImages: collection?.previewImages ?? [],
  };

  return (
    <aside aria-label={t('PREVIEW_ARIA_LABEL')} className="min-w-0 space-y-4 lg:sticky lg:top-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('PREVIEW_TITLE')}</p>
      <CollectionCard collection={preview} />
      <div className="rounded-2xl bg-primary/5 p-5 text-sm text-muted-foreground">
        <p className="mb-2 font-medium text-foreground">{t('TIP_TITLE')}</p>
        <p>{t('TIP_DESCRIPTION')}</p>
      </div>
    </aside>
  );
};
