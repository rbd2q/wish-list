import type { FCWithChildren } from '@/shared/lib/react';

import { IntlMessages } from '../../intl-messages';
import { PublicWishlistQueryProvider } from '../../session-query-provider';

const SharedWishlistLayout: FCWithChildren = ({ children }) => (
  <IntlMessages namespaces={['API_ERRORS', 'SHARED_WISHLIST']}>
    <PublicWishlistQueryProvider>{children}</PublicWishlistQueryProvider>
  </IntlMessages>
);

export default SharedWishlistLayout;
