import { useLocale, useTranslations } from 'next-intl';

import type { WishCatalogItem } from '@/entities/wish';
import { Link } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import { type CurrencyEnum, formatPrice } from '@/shared/lib/currency';

import { IdeasImage } from './ideas-image';

interface IdeasCardProps {
  item: WishCatalogItem;
  preferredCurrency?: CurrencyEnum;
}

export const IdeasCard = ({ item, preferredCurrency }: IdeasCardProps) => {
  const t = useTranslations('WISH');
  const locale = useLocale();

  const coverImageUrl = item.imageUrls[0];
  const currency = preferredCurrency ?? item.primaryCurrency;
  const price = formatPrice(item.prices?.[currency], currency, locale) ?? t('PRICE_NOT_SPECIFIED');

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface">
      <Link
        href={navigationConfig.wish(item.id)}
        className="group block rounded-2xl outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-primary">
        <div className="min-h-24 overflow-hidden bg-surface-secondary">
          <IdeasImage key={coverImageUrl} src={coverImageUrl} />
        </div>
        <div className="space-y-2 p-3">
          <h2 className="text-sm font-medium leading-snug wrap-anywhere group-hover:underline">{item.title}</h2>
          <p className="text-right text-xs text-muted-foreground">{price}</p>
        </div>
      </Link>
    </article>
  );
};
