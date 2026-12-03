import type { Metadata } from 'next';

import { WishFormPage } from '@/_pages/wish-form-page';

export const metadata: Metadata = {
  title: 'Edit Wish',
};

export default async function EditWishRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <WishFormPage id={id} />;
}
