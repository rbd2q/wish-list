import { WishFormPage } from '@/_pages/wish-form-page';

import { IntlMessages } from '../../../../../intl-messages';
import { localizedMetadata } from '../../../../../localized-metadata';

export const generateMetadata = localizedMetadata('WISH_EDIT');

export default async function EditWishRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <IntlMessages namespaces={['WISH_FORM', 'WISH', 'COLLECTION_ENTITY']}>
      <WishFormPage id={id} />
    </IntlMessages>
  );
}
