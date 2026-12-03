import type { FCWithChildren } from '@/shared/lib/react';

import { PublicWishlistQueryProvider } from '../../session-query-provider';

const SharedWishlistLayout: FCWithChildren = ({ children }) => (
  <PublicWishlistQueryProvider>{children}</PublicWishlistQueryProvider>
);

export default SharedWishlistLayout;
