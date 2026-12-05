import { useTranslations } from 'next-intl';

import { UserAvatar } from '@/entities/user';

import type { SharedWishlistAuthor } from '../api';

interface SharedWishlistHeaderProps {
  name: string;
  author: SharedWishlistAuthor;
  showReservationHelp: boolean;
}

export const SharedWishlistHeader = ({ name, author, showReservationHelp }: SharedWishlistHeaderProps) => {
  const t = useTranslations('SHARED_WISHLIST');

  return (
    <header className="rounded-3xl border border-border bg-secondary px-5 py-8 sm:px-8 sm:py-10">
      <h1 className="text-3xl leading-tight font-semibold wrap-anywhere sm:text-4xl">{name}</h1>
      <div className="mt-4 flex items-center gap-3">
        {author.avatarUrl && <UserAvatar user={author} className="size-10 rounded-xl" />}
        <p className="wrap-anywhere text-muted-foreground">
          {t.rich('AUTHOR', {
            name: author.name,
            author: (chunks) => <span className="font-medium text-foreground">{chunks}</span>,
          })}
        </p>
      </div>
      {showReservationHelp && <p className="mt-4 max-w-xl text-sm text-muted-foreground">{t('RESERVATION_HELP')}</p>}
    </header>
  );
};
