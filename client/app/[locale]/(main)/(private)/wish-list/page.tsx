import { WishListPage } from '@/_pages/wish-list-page';

import { IntlMessages } from '../../../intl-messages';
import { localizedMetadata } from '../../../localized-metadata';

export const generateMetadata = localizedMetadata('WISHLIST');

const WishListRoute = () => (
  <IntlMessages namespaces={['WISHLIST', 'WISH', 'COLLECTION_ENTITY']}>
    <WishListPage />
  </IntlMessages>
);

export default WishListRoute;
