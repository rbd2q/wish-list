import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ChangeEvent } from 'react';

import { WishPriority } from '@/entities/wish';
import { CurrencyEnum } from '@/shared/lib/currency';
import { Input } from '@/shared/ui/input';
import { Select, type SelectOption } from '@/shared/ui/select';

import { WishlistPriorityFilter, WishlistSort } from '../../enums';
import { WishlistCollectionFilter } from './wishlist-collection-filter';

interface WishlistFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: WishlistSort;
  onSortChange: (value: WishlistSort) => void;
  priority: WishPriority | null;
  onPriorityChange: (value: WishPriority | null) => void;
  currency: CurrencyEnum;
  collectionIds: string[];
  onCollectionsChange: (value: string[]) => void;
}

export const WishlistFilters = ({
  search,
  onSearchChange,
  sort,
  onSortChange,
  priority,
  onPriorityChange,
  currency,
  collectionIds,
  onCollectionsChange,
}: WishlistFiltersProps) => {
  const t = useTranslations('WISHLIST');

  const tWish = useTranslations('WISH');

  const priorityOptions: SelectOption[] = [
    { value: WishlistPriorityFilter.ALL, name: t('ALL_PRIORITIES') },
    { value: WishPriority.HIGH, name: tWish('PRIORITY_HIGH') },
    { value: WishPriority.MEDIUM, name: tWish('PRIORITY_MEDIUM') },
    { value: WishPriority.LOW, name: tWish('PRIORITY_LOW') },
  ];
  const sortOptions: SelectOption[] = [
    { value: WishlistSort.NEWEST, name: t('SORT_RECENT') },
    { value: WishlistSort.OLDEST, name: t('SORT_OLDEST') },
    { value: WishlistSort.PRICE_ASC, name: t('SORT_PRICE_ASC', { currency }) },
    { value: WishlistSort.PRICE_DESC, name: t('SORT_PRICE_DESC', { currency }) },
  ];

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleSortChange = (value: string | null) => {
    if (value) {
      onSortChange(value as WishlistSort);
    }
  };

  const handlePriorityChange = (value: string | null) => {
    onPriorityChange(value === WishlistPriorityFilter.ALL ? null : (value as WishPriority | null));
  };

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Input
            type="search"
            aria-label={t('SEARCH_ARIA_LABEL')}
            placeholder={t('SEARCH_PLACEHOLDER')}
            value={search}
            onChange={handleSearchChange}
            startContent={<Search size={18} aria-hidden="true" />}
          />
        </div>
        <div className="min-w-0">
          <span id="wishlist-sort-label" className="sr-only">
            {t('SORT_ARIA_LABEL')}
          </span>
          <Select
            aria-labelledby="wishlist-sort-label"
            value={sort}
            onChange={handleSortChange}
            options={sortOptions}
          />
        </div>
        <div className="min-w-0">
          <span id="wishlist-priority-label" className="sr-only">
            {t('PRIORITY_ARIA_LABEL')}
          </span>
          <Select
            aria-labelledby="wishlist-priority-label"
            value={priority ?? WishlistPriorityFilter.ALL}
            onChange={handlePriorityChange}
            options={priorityOptions}
          />
        </div>
      </div>
      <WishlistCollectionFilter value={collectionIds} onChange={onCollectionsChange} />
    </div>
  );
};
