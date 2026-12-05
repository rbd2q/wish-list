import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useContext } from 'react';

import { AuthContext } from '@/entities/session';
import { Link, useRouter } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';

const backLinkClassName =
  'mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-primary';

interface WishPageLayoutProps {
  children: ReactNode;
}

export const WishPageLayout = ({ children }: WishPageLayoutProps) => {
  const t = useTranslations('WISH_DETAILS');

  const { back } = useRouter();
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className="w-full">
      {isAuthenticated ? (
        <button type="button" onClick={back} className={backLinkClassName}>
          <ArrowLeft size={18} aria-hidden="true" />
          {t('BUTTON_BACK')}
        </button>
      ) : (
        <Link href={navigationConfig.home} className={backLinkClassName}>
          <ArrowLeft size={18} aria-hidden="true" />
          {t('LINK_BACK_TO_IDEAS')}
        </Link>
      )}
      {children}
    </div>
  );
};
