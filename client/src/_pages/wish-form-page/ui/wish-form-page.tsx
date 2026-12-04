'use client';

import { LoaderCircle } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

import { useCurrentUser } from '@/entities/session';
import { useGetWishItem } from '@/entities/wish';
import { navigationConfig } from '@/shared/config/navigation';
import { RequestError } from '@/shared/ui/request-error';

import { getEditReturnUrl } from '../lib/get-edit-return-url';
import { AddItemForm } from './add-item-form';

interface WishFormPageProps {
  id?: string;
}

export const WishFormPage = ({ id }: WishFormPageProps) => {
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
        <span>{id ? 'Loading wish…' : 'Loading profile…'}</span>
      </div>
    );
  }

  if (!user || (id && isError)) {
    return (
      <RequestError
        message={isUserError ? 'Could not load your profile.' : 'Could not load the wish.'}
        onRetry={handleRetry}
      />
    );
  }

  if (id && !editableWish) return <p>This wish is unavailable for editing.</p>;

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
