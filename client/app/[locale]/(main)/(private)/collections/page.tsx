import { CollectionsPage } from '@/_pages/collections-page';

import { IntlMessages } from '../../../intl-messages';
import { localizedMetadata } from '../../../localized-metadata';

export const generateMetadata = localizedMetadata('COLLECTIONS');

const CollectionsRoute = () => (
  <IntlMessages namespaces={['COLLECTIONS', 'COLLECTION_ENTITY', 'DELETE_COLLECTION']}>
    <CollectionsPage />
  </IntlMessages>
);

export default CollectionsRoute;
