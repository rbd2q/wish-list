import { useLocale, useTranslations } from 'next-intl';

import { CurrencyEnum, formatPrice, type PriceType } from '@/shared/lib/currency';

interface PricesBlockProps {
  prices: PriceType;
  preferredCurrency: CurrencyEnum;
}

export const PricesBlock = ({ prices, preferredCurrency }: PricesBlockProps) => {
  const t = useTranslations('WISH');
  const locale = useLocale();

  const primaryPrice = formatPrice(prices?.[preferredCurrency], preferredCurrency, locale) ?? t('PRICE_NOT_SPECIFIED');
  const secondaryPrices = Object.values(CurrencyEnum)
    .filter((currency) => currency !== preferredCurrency)
    .map((currency) => formatPrice(prices?.[currency], currency, locale))
    .filter((price) => price !== undefined)
    .join(' / ');

  return (
    <div className="mt-3 space-y-1 wrap-anywhere">
      <p className="text-3xl font-semibold">{primaryPrice}</p>
      {secondaryPrices ? <p className="text-sm text-muted-foreground">≈ {secondaryPrices}</p> : null}
    </div>
  );
};
