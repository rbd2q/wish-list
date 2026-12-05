import { CollectionFormPage } from '@/_pages/collection-form-page';

import { IntlMessages } from '../../../../intl-messages';
import { localizedMetadata } from '../../../../localized-metadata';

export const generateMetadata = localizedMetadata('COLLECTION_NEW');

const NewCollectionRoute = () => (
  <IntlMessages namespaces={['COLLECTION_FORM', 'COLLECTION_ENTITY']}>
    <CollectionFormPage />
  </IntlMessages>
);

export default NewCollectionRoute;
