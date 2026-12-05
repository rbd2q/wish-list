import { Dropdown } from '@heroui/react';
import { Check, MoreHorizontal, RotateCcw, Trash2, Unlink } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { WishListItemType } from '@/entities/wish';
import { useDeleteItem, useMarkAsCompleted, useRestoreWish } from '@/features/manage-wish';

interface CollectionWishMenuProps {
  wish: WishListItemType;
  onRemove: (wishId: string) => void;
  isRemoving: boolean;
}

export const CollectionWishMenu = ({ wish, onRemove, isRemoving }: CollectionWishMenuProps) => {
  const t = useTranslations('COLLECTION_DETAILS.WISH_ACTIONS');
  const { mutate: deleteWish, isPending: isDeleting } = useDeleteItem();
  const { mutate: completeWish, isPending: isCompleting } = useMarkAsCompleted();
  const { mutate: restoreWish, isPending: isRestoring } = useRestoreWish();

  const isPending = isRemoving || isDeleting || isCompleting || isRestoring;
  const completionLabel = wish.isCompleted ? t('BUTTON_RESTORE') : t('BUTTON_COMPLETE');

  const handleRemove = () => {
    onRemove(wish.id);
  };

  const handleDelete = () => {
    deleteWish(wish.id);
  };

  const handleCompletionChange = () => {
    return wish.isCompleted ? restoreWish(wish.id) : completeWish(wish.id);
  };

  return (
    <Dropdown>
      <Dropdown.Trigger
        isDisabled={isPending}
        aria-label={t('BUTTON_MORE_ARIA_LABEL', { title: wish.title })}
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-muted-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-primary">
        <MoreHorizontal size={18} aria-hidden="true" />
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu aria-label={t('MENU_ARIA_LABEL', { title: wish.title })}>
          <Dropdown.Item id="completion" onAction={handleCompletionChange} textValue={completionLabel}>
            {wish.isCompleted ? <RotateCcw size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
            {completionLabel}
          </Dropdown.Item>
          <Dropdown.Item id="remove" onAction={handleRemove} textValue={t('BUTTON_REMOVE')}>
            <Unlink size={16} aria-hidden="true" />
            {t('BUTTON_REMOVE')}
          </Dropdown.Item>
          <Dropdown.Item
            id="delete"
            onAction={handleDelete}
            textValue={t('BUTTON_DELETE')}
            className="text-destructive">
            <Trash2 size={16} aria-hidden="true" />
            {t('BUTTON_DELETE')}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
};
