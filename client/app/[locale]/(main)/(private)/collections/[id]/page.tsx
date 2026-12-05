import { CollectionPage } from '@/_pages/collection-page';

import { IntlMessages } from '../../../../intl-messages';
import { localizedMetadata } from '../../../../localized-metadata';

export const generateMetadata = localizedMetadata('COLLECTION_DETAILS');

interface CollectionRouteProps {
  params: Promise<{ id: string }>;
}

const CollectionRoute = async ({ params }: CollectionRouteProps) => {
  const { id } = await params;

  return (
    <IntlMessages namespaces={['COLLECTION_DETAILS', 'COLLECTION_ENTITY', 'WISH']}>
      <CollectionPage id={id} />
    </IntlMessages>
  );
};

export default CollectionRoute;
