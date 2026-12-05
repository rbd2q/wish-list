import { ExternalLink, Pencil } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { WishListItemType } from '@/entities/wish';
import { usePathname } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import { getStoreUrl } from '@/shared/lib/url';
import { ButtonLink } from '@/shared/ui/button-link';

import { CollectionWishMenu } from './collection-wish-menu';

interface CollectionWishActionsProps {
  wish: WishListItemType;
  onRemove: (wishId: string) => void;
  isRemoving: boolean;
}

export const CollectionWishActions = ({ wish, onRemove, isRemoving }: CollectionWishActionsProps) => {
  const t = useTranslations('COLLECTION_DETAILS.WISH_ACTIONS');
  const pathname = usePathname();

  const storeUrl = getStoreUrl(wish.url);
  const isExcludedFromSharing = wish.isHidden !== false || wish.isCompleted !== false;

  return (
    <div className="w-full space-y-2">
      {isExcludedFromSharing && <p className="text-xs text-muted-foreground">{t('HIDDEN_FROM_GUESTS')}</p>}
      <div className="flex items-center gap-2">
        {storeUrl ? (
          <ButtonLink
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-8! flex-1 rounded-lg! px-3! py-1! text-xs! [&_svg]:size-3.5!">
            <ExternalLink aria-hidden="true" />
            {t('LINK_VISIT_STORE')}
            <span className="sr-only"> ({t('LINK_OPENS_NEW_TAB')})</span>
          </ButtonLink>
        ) : (
          <span className="flex-1 text-xs text-muted-foreground">
            {wish.isCompleted ? t('COMPLETED') : t('NO_STORE_LINK')}
          </span>
        )}
        <ButtonLink
          href={navigationConfig.editWish(wish.id, pathname)}
          aria-label={t('LINK_EDIT_ARIA_LABEL', { title: wish.title })}
          className="size-8! min-h-8! rounded-lg! bg-surface-secondary! p-0! text-muted-foreground! [&_svg]:size-4!">
          <Pencil aria-hidden="true" />
        </ButtonLink>
        <CollectionWishMenu wish={wish} onRemove={onRemove} isRemoving={isRemoving} />
      </div>
    </div>
  );
};
