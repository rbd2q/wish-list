'use client';

import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { useGetMyWishlist } from '@/entities/wish';
import { Button } from '@/shared/ui/button';
import { WishlistItems, WishlistItemsSkeleton } from '@/widgets/wishlist-items';

import { useWishlistFilters } from './model';
import { WishlistEmpty, WishlistFilters, WishlistHeader, WishlistStatus } from './ui';

export const WishListPage = () => {
  const t = useTranslations('WISHLIST');
  const tWish = useTranslations('WISH');

  const { data, isLoading, isError, refetch } = useGetMyWishlist();
  const {
    wishes,
    section,
    completedCount,
    currency,
    setSection,
    search,
    setSearch,
    sort,
    setSort,
    priority,
    setPriority,
    collectionIds,
    setCollectionIds,
    hasFilters,
    displayedItems,
  } = useWishlistFilters(data);

  const isUnavailable = isLoading || isError;
  const activeCount = wishes.length - completedCount;

  const handleRetry = () => {
    refetch();
  };

  return (
    <div className="flex w-full flex-1 flex-col gap-6">
      <WishlistHeader activeCount={activeCount} completedCount={completedCount} isUnavailable={isUnavailable}>
        <WishlistStatus
          section={section}
          onSectionChange={setSection}
          activeCount={activeCount}
          completedCount={completedCount}
          isUnavailable={isUnavailable}
        />
        <WishlistFilters
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          priority={priority}
          onPriorityChange={setPriority}
          currency={currency}
          collectionIds={collectionIds}
          onCollectionsChange={setCollectionIds}
        />
      </WishlistHeader>
      {isLoading ? (
        <WishlistItemsSkeleton />
      ) : isError ? (
        <div role="alert" className="rounded-xl border border-border bg-surface p-6">
          <p>{tWish('LOAD_WISHLIST_FAILED')}</p>
          <Button className="mt-4" onPress={handleRetry}>
            {t('BUTTON_TRY_AGAIN')}
          </Button>
        </div>
      ) : displayedItems.length ? (
        <Fragment>
          <p role="status" className="sr-only">
            {t('RESULT_COUNT', { count: displayedItems.length })}
          </p>
          <WishlistItems items={displayedItems} preferredCurrency={currency} />
        </Fragment>
      ) : (
        <WishlistEmpty hasFilters={hasFilters} hasWishes={!!wishes.length} section={section} />
      )}
    </div>
  );
};
