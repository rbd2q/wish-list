'use client';

import clsx from 'clsx';
import { Heart, LayoutGrid, Lightbulb, LogOut, Plus, UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { navigationConfig } from '@/shared/config/navigation';
import { ButtonLink } from '@/shared/ui/button-link';
import { LanguageSwitcher } from '@/shared/ui/language-switcher';

import { NavigationMenuItem } from '../navigation-menu-item';

const navigationItems = [
  { href: navigationConfig.wishlist, label: 'LINK_WISHLIST', icon: Heart },
  { href: navigationConfig.collections, label: 'LINK_COLLECTIONS', icon: LayoutGrid },
  { href: navigationConfig.home, label: 'LINK_IDEAS', icon: Lightbulb },
  { href: navigationConfig.profile, label: 'LINK_PROFILE', icon: UserRound },
] as const;

const navigationLinkClassName =
  'flex min-h-12 items-center gap-3 rounded-xl p-3 text-sm leading-normal font-medium transition-colors';

interface NavigationMenuProps {
  onNavigate?: () => void;
  onLogout: () => void;
  languagePopoverContainer?: Element;
}

export const NavigationMenu = ({ onNavigate, onLogout, languagePopoverContainer }: NavigationMenuProps) => {
  const t = useTranslations('NAVIGATION');

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5 pt-5">
      <ButtonLink href={navigationConfig.addWish} onClick={onNavigate} className="mx-4 w-[calc(100%-32px)]">
        <Plus className="size-5 shrink-0" aria-hidden="true" />
        {t('LINK_ADD_WISH')}
      </ButtonLink>
      <nav aria-label={t('MAIN_ARIA_LABEL')} className="flex flex-col gap-1 px-3">
        {navigationItems.map(({ href, label, icon: Icon }) => (
          <NavigationMenuItem
            key={href}
            href={href}
            label={t(label)}
            icon={Icon}
            onClick={onNavigate}
            className={navigationLinkClassName}
          />
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-2 border-t border-border px-3 py-4">
        <LanguageSwitcher fullWidth popoverContainer={languagePopoverContainer} />
        <button
          type="button"
          onClick={onLogout}
          className={clsx(
            navigationLinkClassName,
            'w-full text-left text-muted-foreground hover:bg-danger-soft hover:text-destructive',
          )}>
          <LogOut className="size-5 shrink-0" aria-hidden="true" />
          {t('BUTTON_SIGN_OUT')}
        </button>
      </div>
    </div>
  );
};
