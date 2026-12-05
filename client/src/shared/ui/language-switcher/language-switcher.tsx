'use client';

import { ListBox, Select, type SelectProps } from '@heroui/react';
import clsx from 'clsx';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from '@/i18n/navigation';
import { isLocale, type Locale, localeOptions } from '@/shared/config/locale';

const flagCodes: Record<Locale, string> = {
  en: 'GB',
  ru: 'RU',
};

interface LanguageSwitcherProps {
  className?: string;
  fullWidth?: boolean;
  popoverContainer?: Element;
}

export const LanguageSwitcher = ({ className, fullWidth, popoverContainer }: LanguageSwitcherProps) => {
  const t = useTranslations('COMMON');
  const locale = useLocale();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange: NonNullable<SelectProps<object>['onChange']> = (nextLocale) => {
    if (!isLocale(nextLocale) || nextLocale === locale) return;

    const { hash, search } = window.location;

    startTransition(() => {
      replace(`${pathname}${search}${hash}`, { locale: nextLocale, scroll: false });
    });
  };

  return (
    <Select
      aria-label={t('LANGUAGE_SWITCHER_ARIA_LABEL')}
      aria-busy={isPending}
      className={clsx('shrink-0', !fullWidth && 'w-36', className)}
      fullWidth={fullWidth}
      value={locale}
      onChange={handleLanguageChange}
      isDisabled={isPending}>
      <Select.Trigger className="min-h-12 items-center">
        <Select.Value className="text-sm font-medium" />
        <Select.Indicator aria-hidden="true" className="end-3" />
      </Select.Trigger>
      <Select.Popover
        placement="bottom start"
        className="rounded-xl border border-border"
        isNonModal={!!popoverContainer}
        UNSTABLE_portalContainer={popoverContainer}>
        <ListBox>
          {localeOptions.map(({ value, name }) => (
            <ListBox.Item
              key={value}
              id={value}
              textValue={name}
              className="min-h-10 rounded-lg data-[selected=true]:bg-secondary data-[selected=true]:text-primary">
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap" lang={value}>
                <Image
                  src={`/images/flags/cfi/3x2/${flagCodes[value]}.svg`}
                  alt=""
                  width={21}
                  height={14}
                  className="shrink-0 rounded-[3px] ring-1 ring-border"
                />
                {name}
              </span>
              <ListBox.ItemIndicator className="text-primary" />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
};
