import { times } from 'lodash';

export const SharedWishlistSkeleton = () => (
  <div className="space-y-6">
    <span className="sr-only">Loading wish list…</span>
    <div className="h-40 rounded-3xl bg-surface-secondary motion-safe:animate-pulse" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {times(3, (index) => (
        <div key={index} className="h-72 rounded-2xl bg-surface-secondary motion-safe:animate-pulse" />
      ))}
    </div>
  </div>
);
