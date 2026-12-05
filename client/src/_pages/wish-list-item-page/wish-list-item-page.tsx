'use client';

import { useTranslations } from 'next-intl';

import { useCurrentUser } from '@/entities/session';
import { useGetWishItem } from '@/entities/wish';
import { RequestError } from '@/shared/ui/request-error';

import { WishDetails, WishDetailsSkeleton, WishPageLayout } from './ui';

interface WishListItemPageProps {
  id: string;
}

export const WishListItemPage = ({ id }: WishListItemPageProps) => {
  const t = useTranslations('WISH_DETAILS');
  const tWish = useTranslations('WISH');

  const { data: user } = useCurrentUser();
  const { data: wish, isLoading, isError, refetch } = useGetWishItem(id);

  const handleRetry = () => {
    refetch();
  };

  return (
    <WishPageLayout>
      {isLoading ? (
        <WishDetailsSkeleton />
      ) : isError ? (
        <RequestError message={tWish('LOAD_WISH_FAILED')} onRetry={handleRetry} />
      ) : !wish ? (
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h1 className="text-xl font-semibold">{t('UNAVAILABLE_TITLE')}</h1>
          <p className="mt-2 text-muted-foreground">{t('UNAVAILABLE_DESCRIPTION')}</p>
        </div>
      ) : (
        <WishDetails wish={wish} preferredCurrency={user?.preferredCurrency ?? wish.primaryCurrency} />
      )}
    </WishPageLayout>
  );
};
