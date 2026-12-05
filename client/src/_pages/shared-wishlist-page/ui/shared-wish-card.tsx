import { ExternalLink, Gift } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import type { SyntheticEvent } from 'react';

import { formatPrice } from '@/shared/lib/currency';
import { getStoreUrl } from '@/shared/lib/url';
import { Button } from '@/shared/ui/button';

import { type SharedWishlistCard, useChangeReservation } from '../api';
import { ReservationAction, ReservationState } from '../model';

interface SharedWishCardProps {
  card: SharedWishlistCard;
  token: string;
  isCheckingVisitor: boolean;
}

export const SharedWishCard = ({ card, token, isCheckingVisitor }: SharedWishCardProps) => {
  const t = useTranslations('SHARED_WISHLIST');
  const locale = useLocale();
  const { id, title, imageUrl, price, storeUrl, reservation } = card;
  const { mutate: changeReservation, isPending, errorMessage } = useChangeReservation(token, id);

  const priceLabel = price && formatPrice(price.amount, price.currency, locale);
  const storeLink = getStoreUrl(storeUrl);

  const visibleReservation = isCheckingVisitor ? undefined : reservation;
  const isReservedByYou = visibleReservation === ReservationState.RESERVED_BY_YOU;
  const reservationActionLabel = isCheckingVisitor
    ? t('BUTTON_CHECKING')
    : isReservedByYou
      ? t('BUTTON_CANCEL_RESERVATION')
      : t('BUTTON_RESERVE');

  const handleChangeReservation = () => {
    changeReservation(isReservedByYou ? ReservationAction.CANCEL : ReservationAction.RESERVE);
  };

  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.visibility = 'hidden';
  };

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
        <div className="absolute inset-0 grid place-items-center text-muted-foreground">
          <Gift className="size-8" aria-hidden="true" />
        </div>
        {imageUrl && (
          <Image
            key={imageUrl}
            src={imageUrl}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
            className="bg-surface-secondary object-contain p-3"
            onError={handleImageError}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 p-4 sm:p-5">
        <h2 className="text-lg font-semibold wrap-anywhere">{title}</h2>
        {priceLabel && <p className="font-semibold">{priceLabel}</p>}
        {(reservation || storeLink) && (
          <div className="mt-auto flex w-full flex-wrap items-center gap-x-4 gap-y-2">
            {reservation && (
              <div className="flex min-h-10 w-40 max-w-full items-center">
                {visibleReservation === ReservationState.RESERVED ? (
                  <span role="status" className="text-sm font-medium text-muted-foreground">
                    {t('RESERVED')}
                  </span>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    className="w-full"
                    isPending={isPending || isCheckingVisitor}
                    variant={isReservedByYou ? 'secondary' : 'primary'}
                    onPress={handleChangeReservation}>
                    {reservationActionLabel}
                  </Button>
                )}
              </div>
            )}
            {storeLink && (
              <a
                href={storeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg text-sm font-medium text-primary underline-offset-4 hover:underline">
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                {t('LINK_OPEN_STORE')}
              </a>
            )}
          </div>
        )}
        {reservation && (
          <p
            className={
              reservation === ReservationState.RESERVED_BY_YOU
                ? 'min-h-5 text-sm font-medium text-muted-foreground'
                : 'sr-only'
            }>
            {isReservedByYou && t('RESERVED_BY_YOU')}
          </p>
        )}
        {visibleReservation !== undefined && errorMessage && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
        )}
      </div>
    </article>
  );
};
