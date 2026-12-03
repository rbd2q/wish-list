import { UserAvatar } from '@/entities/user';

import type { SharedWishlistAuthor } from '../api';

interface SharedWishlistHeaderProps {
  name: string;
  author: SharedWishlistAuthor;
  showReservationHelp: boolean;
}

export const SharedWishlistHeader = ({ name, author, showReservationHelp }: SharedWishlistHeaderProps) => (
  <header className="rounded-3xl border border-border bg-secondary px-5 py-8 sm:px-8 sm:py-10">
    <h1 className="text-3xl leading-tight font-semibold wrap-anywhere sm:text-4xl">{name}</h1>
    <div className="mt-4 flex items-center gap-3">
      {author.avatarUrl && <UserAvatar user={author} className="size-10 rounded-xl" />}
      <p className="wrap-anywhere text-muted-foreground">
        By <span className="font-medium text-foreground">{author.name}</span>
      </p>
    </div>
    {showReservationHelp && (
      <p className="mt-4 max-w-xl text-sm text-muted-foreground">
        You can cancel a reservation in the same browser you used to make it.
      </p>
    )}
  </header>
);
