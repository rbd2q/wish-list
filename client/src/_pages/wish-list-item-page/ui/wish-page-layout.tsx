import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type ReactNode, useContext } from 'react';

import { AuthContext } from '@/entities/session';
import { navigationConfig } from '@/shared/config/navigation';

const backLinkClassName =
  'mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-primary';

interface WishPageLayoutProps {
  children: ReactNode;
}

export const WishPageLayout = ({ children }: WishPageLayoutProps) => {
  const { back } = useRouter();
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className="w-full">
      {isAuthenticated ? (
        <button type="button" onClick={back} className={backLinkClassName}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back
        </button>
      ) : (
        <Link href={navigationConfig.home} className={backLinkClassName}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Ideas
        </Link>
      )}
      {children}
    </div>
  );
};
