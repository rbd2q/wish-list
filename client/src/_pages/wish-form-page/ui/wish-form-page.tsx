'use client';

import { LoaderCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useCurrentUser } from '@/entities/session';
import { useGetWishItem } from '@/entities/wish';
import { useRouter } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import { RequestError } from '@/shared/ui/request-error';

import { getEditReturnUrl } from '../lib/get-edit-return-url';
import { AddItemForm } from './add-item-form';

interface WishFormPageProps {
  id?: string;
}

export const WishFormPage = ({ id }: WishFormPageProps) => {
  const t = useTranslations('WISH_FORM');
  const tWish = useTranslations('WISH');

  const { push } = useRouter();
  const searchParams = useSearchParams();
  const collectionId = searchParams.get('collectionId') ?? undefined;
  const from = searchParams.get('from');

  const { data: wish, isLoading, isError, refetch } = useGetWishItem(id ?? '');
  const { data: user, isLoading: isUserLoading, isError: isUserError, refetch: refetchUser } = useCurrentUser();

  const editableWish = wish && 'userId' in wish && wish.userId === user?.id ? wish : undefined;

  const handleReturn = () => {
    if (!id) return push(collectionId ? navigationConfig.collection(collectionId) : navigationConfig.wishlist);

    push(getEditReturnUrl(from, window.location.origin) ?? navigationConfig.wish(id));
  };

  const handleRetry = () => {
    refetch();
    refetchUser();
  };

  if (isUserLoading || (id && isLoading)) {
    return (
      <div role="status" className="flex min-h-64 w-full flex-col items-center justify-center gap-3">
        <LoaderCircle aria-hidden="true" className="size-10 animate-spin text-primary motion-reduce:animate-none" />
        <span>{t(id ? 'LOADING_WISH' : 'LOADING_PROFILE')}</span>
      </div>
    );
  }

  if (!user || (id && isError)) {
    const message = isUserError ? t('PROFILE_LOAD_FAILED') : tWish('LOAD_WISH_FAILED');

    return <RequestError message={message} onRetry={handleRetry} />;
  }

  if (id && !editableWish) return <p>{t('WISH_EDIT_UNAVAILABLE')}</p>;

  return (
    <AddItemForm
      key={id ?? 'new'}
      wish={editableWish}
      preferredCurrency={user.preferredCurrency}
      collectionId={collectionId}
      onBack={handleReturn}
    />
  );
};
