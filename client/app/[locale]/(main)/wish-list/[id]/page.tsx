import { WishListItemPage } from '@/_pages/wish-list-item-page';

import { IntlMessages } from '../../../intl-messages';
import { localizedMetadata } from '../../../localized-metadata';

export const generateMetadata = localizedMetadata('WISH_DETAILS');

export default async function WishListItemRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <IntlMessages namespaces={['WISH_DETAILS', 'WISH', 'COLLECTION_ENTITY']}>
      <WishListItemPage id={id} />
    </IntlMessages>
  );
}
