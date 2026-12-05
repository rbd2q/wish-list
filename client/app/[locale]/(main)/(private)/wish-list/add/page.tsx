import { WishFormPage } from '@/_pages/wish-form-page';

import { IntlMessages } from '../../../../intl-messages';
import { localizedMetadata } from '../../../../localized-metadata';

export const generateMetadata = localizedMetadata('WISH_NEW');

const AddWishRoute = () => (
  <IntlMessages namespaces={['WISH_FORM', 'WISH', 'COLLECTION_ENTITY']}>
    <WishFormPage />
  </IntlMessages>
);

export default AddWishRoute;
