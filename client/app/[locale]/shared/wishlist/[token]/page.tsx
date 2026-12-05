import { SharedWishlistPage } from '@/_pages/shared-wishlist-page';

import { localizedMetadata } from '../../../localized-metadata';

export const generateMetadata = localizedMetadata('SHARED_WISHLIST', {
  referrer: 'no-referrer',
  robots: { index: false, follow: false },
});

interface SharedWishlistRouteProps {
  params: Promise<{ token: string }>;
}

const SharedWishlistRoute = async ({ params }: SharedWishlistRouteProps) => {
  const { token } = await params;

  return <SharedWishlistPage token={token} />;
};

export default SharedWishlistRoute;
