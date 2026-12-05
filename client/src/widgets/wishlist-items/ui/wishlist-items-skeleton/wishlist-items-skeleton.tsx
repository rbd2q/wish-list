import { times } from 'lodash';
import { useTranslations } from 'next-intl';

import { ItemCardSkeleton } from '@/entities/wish';

export const WishlistItemsSkeleton = () => {
  const t = useTranslations('WISH');

  return (
    <div aria-busy="true" className="w-full">
      <span role="status" className="sr-only">
        {t('LOADING_WISHES')}
      </span>
      <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,288px),1fr))] gap-4">
        {times(6, (index) => (
          <ItemCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};
