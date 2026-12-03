import type { Metadata } from 'next';

import { WishFormPage } from '@/_pages/wish-form-page';

export const metadata: Metadata = {
  title: 'Add Wish',
};

const AddWishRoute = () => <WishFormPage />;

export default AddWishRoute;
