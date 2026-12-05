import { Plus, ShoppingBag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';

import { AuthContext } from '@/entities/session';
import { PricesBlock, type WishCatalogItem, type WishListItemType } from '@/entities/wish';
import { AddToWishlistButton } from '@/features/add-to-wishlist';
import { WishOwnerActions } from '@/features/manage-wish';
import { useRouter } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import type { CurrencyEnum } from '@/shared/lib/currency';
import { getStoreUrl } from '@/shared/lib/url';
import { ButtonLink } from '@/shared/ui/button-link';
import { LanguageSwitcher } from '@/shared/ui/language-switcher';

import { WishAddedDate } from './wish-added-date';
import { WishCollections } from './wish-collections';
import { WishDescription } from './wish-description';
import { WishGallery } from './wish-gallery';
import { WishSource } from './wish-source';

interface WishDetailsProps {
  wish: WishCatalogItem | WishListItemType;
  preferredCurrency: CurrencyEnum;
}

export const WishDetails = ({ wish, preferredCurrency }: WishDetailsProps) => {
  const t = useTranslations('WISH_DETAILS');
  const tWish = useTranslations('WISH');

  const { replace } = useRouter();
  const { userId, isAuthenticated } = useContext(AuthContext);

  const sourceUrl = getStoreUrl(wish.url);
  const accountWish = isAuthenticated && 'userId' in wish ? wish : undefined;
  const isOwner = !!accountWish && accountWish.userId === userId;
  const collectionIds = accountWish?.collectionIds ?? [];
  const hasCollections = isOwner && !!collectionIds.length;

  const handleDeleted = () => replace(navigationConfig.wishlist);

  return (
    <article className="grid min-w-0 grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
      <WishGallery key={wish.id} images={wish.imageUrls} title={wish.title} />
      <div className="min-w-0 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold leading-tight wrap-anywhere lg:text-3xl">{wish.title}</h1>
          <PricesBlock prices={wish.prices} preferredCurrency={preferredCurrency} />
        </div>
        <WishDescription description={wish.description} />
        <WishSource sourceUrl={sourceUrl} />
        {accountWish ? <WishAddedDate date={accountWish.date} /> : null}
        {hasCollections ? <WishCollections collectionIds={collectionIds} /> : null}
        <div className="space-y-3">
          {sourceUrl ? (
            <ButtonLink href={sourceUrl} target="_blank" rel="noopener noreferrer" className="w-full">
              <ShoppingBag size={18} aria-hidden="true" />
              {tWish('LINK_VISIT_STORE')}
              <span className="sr-only"> {t('LINK_NEW_TAB_HINT')}</span>
            </ButtonLink>
          ) : null}
          {isOwner ? (
            <WishOwnerActions wish={accountWish} onDeleted={handleDeleted} />
          ) : isAuthenticated ? (
            <AddToWishlistButton wish={wish} />
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <ButtonLink href={navigationConfig.authForWish(wish.id)} className="min-w-0 grow basis-52">
                <Plus size={18} aria-hidden="true" />
                {t('LINK_SIGN_IN_TO_ADD')}
              </ButtonLink>
              <LanguageSwitcher className="ml-auto" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
