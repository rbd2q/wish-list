import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { EmptyBlock } from '@/shared/ui/empty-block';

import { WishlistSection } from '../../enums';

interface WishlistEmptyProps {
  hasFilters: boolean;
  hasWishes: boolean;
  section: WishlistSection;
}

export const WishlistEmpty = ({ hasFilters, hasWishes, section }: WishlistEmptyProps) => {
  const t = useTranslations('WISHLIST');

  return (
    <div className="grid flex-1 content-center justify-items-center px-4 py-10 text-center">
      {hasFilters ? (
        <Fragment>
          <p className="font-medium">{t('NO_RESULTS_TITLE')}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t('NO_RESULTS_DESCRIPTION')}</p>
        </Fragment>
      ) : (
        <Fragment>
          <EmptyBlock />
          <p className="text-sm text-muted-foreground">
            {!hasWishes
              ? t('EMPTY_FIRST_WISH')
              : section === WishlistSection.COMPLETED
                ? t('EMPTY_COMPLETED')
                : t('EMPTY_ACTIVE')}
          </p>
        </Fragment>
      )}
    </div>
  );
};
