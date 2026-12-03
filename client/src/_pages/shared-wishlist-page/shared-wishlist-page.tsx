'use client';

import { isAxiosError } from 'axios';
import { Gift, Link2Off } from 'lucide-react';

import { RequestError } from '@/shared/ui/request-error';

import { useSharedWishlist } from './api';
import { SharedWishCard, SharedWishlistHeader, SharedWishlistLayout, SharedWishlistSkeleton } from './ui';

interface SharedWishlistPageProps {
  token: string;
}

export const SharedWishlistPage = ({ token }: SharedWishlistPageProps) => {
  const { data: wishlist, error, isError, isFetching, isLoading, isPaused, refetch } = useSharedWishlist(token);
  const showReservationHelp = !!wishlist?.cards.some((card) => card.reservation !== undefined);
  const isUnavailable = isAxiosError(error) && error.response?.status === 404;

  if (isLoading) {
    return (
      <SharedWishlistLayout>
        <SharedWishlistSkeleton />
      </SharedWishlistLayout>
    );
  }

  if (isUnavailable) {
    return (
      <SharedWishlistLayout>
        <section className="rounded-2xl border border-border bg-surface px-5 py-12 text-center">
          <Link2Off className="mx-auto size-8 text-primary" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-semibold">This link is unavailable</h1>
          <p className="mt-2 text-muted-foreground">Ask the list owner for a current link.</p>
        </section>
      </SharedWishlistLayout>
    );
  }

  if (isError || !wishlist) {
    return (
      <SharedWishlistLayout>
        <h1 className="sr-only">Shared wish list</h1>
        <RequestError message="Could not load this wish list." onRetry={refetch} />
      </SharedWishlistLayout>
    );
  }

  return (
    <SharedWishlistLayout>
      <SharedWishlistHeader
        name={wishlist.list.name}
        author={wishlist.author}
        showReservationHelp={showReservationHelp}
      />
      {wishlist.cards.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.cards.map((card) => (
            <SharedWishCard key={card.id} card={card} token={token} isCheckingVisitor={isFetching || isPaused} />
          ))}
        </div>
      ) : (
        <section className="mt-6 rounded-2xl border border-border bg-surface px-5 py-10 text-center">
          <Gift className="mx-auto size-8 text-primary" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-semibold">No gifts to show yet</h2>
          <p className="mt-2 text-muted-foreground">Check back for new wishes.</p>
        </section>
      )}
    </SharedWishlistLayout>
  );
};
