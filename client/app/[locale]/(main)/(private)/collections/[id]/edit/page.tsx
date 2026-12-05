import { CollectionFormPage } from '@/_pages/collection-form-page';

import { IntlMessages } from '../../../../../intl-messages';
import { localizedMetadata } from '../../../../../localized-metadata';

export const generateMetadata = localizedMetadata('COLLECTION_EDIT');

interface EditCollectionRouteProps {
  params: Promise<{ id: string }>;
}

const EditCollectionRoute = async ({ params }: EditCollectionRouteProps) => {
  const { id } = await params;

  return (
    <IntlMessages namespaces={['COLLECTION_FORM', 'COLLECTION_ENTITY', 'DELETE_COLLECTION']}>
      <CollectionFormPage id={id} />
    </IntlMessages>
  );
};

export default EditCollectionRoute;
