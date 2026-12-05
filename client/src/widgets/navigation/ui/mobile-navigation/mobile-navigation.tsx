'use client';

import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment, useEffect, useRef, useState } from 'react';

import { usePathname } from '@/i18n/navigation';
import { Brand } from '@/shared/ui/brand';

import { NavigationMenu } from '../navigation-menu';
import styles from './mobile-navigation.module.scss';

interface MobileNavigationProps {
  onLogout: () => void;
}

export const MobileNavigation = ({ onLogout }: MobileNavigationProps) => {
  const t = useTranslations('NAVIGATION');
  const pathname = usePathname();

  const menuRef = useRef<HTMLDialogElement>(null);

  const [openMenuElement, setOpenMenuElement] = useState<HTMLDialogElement | null>(null);

  const closeMenu = () => {
    menuRef.current?.close();
  };

  const openMenu = () => {
    const menuElement = menuRef.current;

    if (!menuElement) return;

    menuElement.showModal();
    setOpenMenuElement(menuElement);
  };

  const handleMenuClose = () => setOpenMenuElement(null);

  const handleLogout = () => {
    closeMenu();
    onLogout();
  };

  useEffect(() => {
    // Also close on browser back/forward and programmatic navigation.
    menuRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleResize = () => {
      if (desktopQuery.matches) menuRef.current?.close();
    };

    desktopQuery.addEventListener('change', handleResize);

    return () => desktopQuery.removeEventListener('change', handleResize);
  }, []);

  return (
    <Fragment>
      <header className={styles.header}>
        <Brand />
        <button
          type="button"
          className={styles.header_toggle}
          onClick={openMenu}
          aria-label={t('BUTTON_OPEN_MENU_ARIA_LABEL')}
          aria-expanded={!!openMenuElement}>
          <Menu aria-hidden="true" />
        </button>
      </header>
      <dialog
        ref={menuRef}
        id="mobile-navigation"
        aria-label={t('MOBILE_MENU_ARIA_LABEL')}
        className={styles.menu}
        onClose={handleMenuClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}>
        <div className={styles.menu_content}>
          <div className={styles.menu_heading}>
            <Brand onNavigate={closeMenu} />
            <button
              type="button"
              className={styles.header_toggle}
              onClick={closeMenu}
              aria-label={t('BUTTON_CLOSE_MENU_ARIA_LABEL')}
              autoFocus>
              <X aria-hidden="true" />
            </button>
          </div>
          <NavigationMenu
            onNavigate={closeMenu}
            onLogout={handleLogout}
            languagePopoverContainer={openMenuElement ?? undefined}
          />
        </div>
      </dialog>
    </Fragment>
  );
};
