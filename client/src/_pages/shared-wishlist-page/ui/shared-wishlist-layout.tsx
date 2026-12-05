import { Heart } from 'lucide-react';

import type { FCWithChildren } from '@/shared/lib/react';
import { LanguageSwitcher } from '@/shared/ui/language-switcher';

export const SharedWishlistLayout: FCWithChildren = ({ children }) => (
  <main className="mx-auto w-full max-w-[1160px] px-5 pt-6 pb-12 sm:px-8">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="inline-flex items-center gap-2.5 text-lg font-semibold">
        <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Heart className="size-[18px]" fill="currentColor" aria-hidden="true" />
        </span>
        Wishly
      </div>
      <LanguageSwitcher />
    </div>
    {children}
  </main>
);
