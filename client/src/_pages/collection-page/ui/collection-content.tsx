import { useTranslations } from 'next-intl';

import type { WishListItemType } from '@/entities/wish';
import type { CurrencyEnum } from '@/shared/lib/currency';
import { RequestError } from '@/shared/ui/request-error';

import { CollectionWishes } from './collection-wishes';
import { CollectionWishesSkeleton } from './collection-wishes-skeleton';

interface CollectionContentProps {
  items: WishListItemType[];
  currency: CurrencyEnum;
  isLoading: boolean;
  isError: boolean;
  isRemoving: boolean;
  onRemove: (wishId: string) => void;
  onRetry: () => void;
}

export const CollectionContent = ({
  items,
  currency,
  isLoading,
  isError,
  isRemoving,
  onRemove,
  onRetry,
}: CollectionContentProps) => {
  const t = useTranslations('COLLECTION_DETAILS');

  if (isLoading) return <CollectionWishesSkeleton />;

  if (isError) return <RequestError message={t('ERROR_LOAD_WISHES')} onRetry={onRetry} />;

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <h2 className="text-xl font-semibold">{t('EMPTY_TITLE')}</h2>
        <p className="mt-2 text-muted-foreground">{t('EMPTY_DESCRIPTION')}</p>
      </div>
    );
  }

  return <CollectionWishes items={items} onRemove={onRemove} isRemoving={isRemoving} currency={currency} />;
};
