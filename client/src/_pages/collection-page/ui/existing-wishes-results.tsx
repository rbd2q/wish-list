import { useTranslations } from 'next-intl';

import type { WishListItemType } from '@/entities/wish';

import { ExistingWishOption } from './existing-wish-option';

interface ExistingWishesResultsProps {
  items: WishListItemType[];
  hasAvailableItems: boolean;
  isPending: boolean;
  onAdd: (wishId: string) => void;
}

export const ExistingWishesResults = ({ items, hasAvailableItems, isPending, onAdd }: ExistingWishesResultsProps) => {
  const t = useTranslations('COLLECTION_DETAILS.MEMBERSHIP');

  if (!items.length) {
    return (
      <p role="status" className="py-6 text-muted-foreground">
        {hasAvailableItems ? t('NO_MATCHES') : t('NO_AVAILABLE_WISHES')}
      </p>
    );
  }

  return (
    <ul>
      {items.map((wish) => (
        <ExistingWishOption key={wish.id} wish={wish} onAdd={onAdd} isPending={isPending} />
      ))}
    </ul>
  );
};
