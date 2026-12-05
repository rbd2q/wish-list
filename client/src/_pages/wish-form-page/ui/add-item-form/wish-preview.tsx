import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';

import { PriorityBadge, type WishPriority } from '@/entities/wish';
import { type CurrencyEnum, formatPrice } from '@/shared/lib/currency';

interface WishPreviewProps {
  priority?: WishPriority;
  imageUrl?: string;
  title?: string;
  price?: string;
  currency?: CurrencyEnum;
  description?: string;
}

export const WishPreview = ({ imageUrl, title, price, currency, description, priority }: WishPreviewProps) => {
  const t = useTranslations('WISH_FORM.PREVIEW');
  const locale = useLocale();
  const tWish = useTranslations('WISH');

  const normalizedPrice = price?.trim().replace(',', '.');
  const displayPrice =
    (normalizedPrice && currency && formatPrice(Number(normalizedPrice), currency, locale)) ||
    tWish('PRICE_NOT_SPECIFIED');

  return (
    <aside className="min-w-0">
      <h2 className="mb-3 text-lg font-semibold">{t('TITLE')}</h2>
      <article className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="relative flex aspect-square items-center justify-center bg-surface-secondary">
          {imageUrl ? (
            <Image unoptimized fill src={imageUrl} alt={t('IMAGE_ALT')} className="object-contain p-4" />
          ) : (
            <span className="text-muted-foreground">{tWish('IMAGE_UNAVAILABLE')}</span>
          )}
        </div>
        <div className="space-y-3 p-5">
          {priority ? <PriorityBadge priority={priority} /> : null}
          <h3 className="text-xl font-semibold wrap-anywhere">{title || t('PLACEHOLDER_TITLE')}</h3>
          <p>{displayPrice}</p>
          {description ? <p className="whitespace-pre-wrap wrap-anywhere">{description}</p> : null}
        </div>
      </article>
    </aside>
  );
};
