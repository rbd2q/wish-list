import { Check, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { isWishInWishlist, useGetMyWishlist, type WishListItemType } from '@/entities/wish';
import { Button } from '@/shared/ui/button';

import { useAddToMyWishlist } from '../api';

interface AddToWishlistButtonProps {
  wish: Pick<WishListItemType, 'id' | 'sourceWishId'>;
}

export const AddToWishlistButton = ({ wish }: AddToWishlistButtonProps) => {
  const t = useTranslations('WISH');

  const { data: wishlist, isPending: isLoadingWishlist, isError: isWishlistError } = useGetMyWishlist();
  const { mutate: addWish, isPending: isAdding } = useAddToMyWishlist();

  const isAdded = isWishInWishlist(wish, wishlist ?? []);
  const isDisabled = isLoadingWishlist || isWishlistError || isAdding || isAdded;
  const label = isAdding
    ? t('BUTTON_ADDING')
    : isAdded
      ? t('BUTTON_ADDED')
      : isWishlistError
        ? t('BUTTON_WISHLIST_UNAVAILABLE')
        : t('BUTTON_ADD_TO_WISHLIST');

  const handleAddToWishlist = () => {
    addWish(wish.id);
  };

  return (
    <Button className="w-full" size="sm" isDisabled={!!isDisabled} onPress={handleAddToWishlist}>
      {isAdded ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
      {label}
    </Button>
  );
};
