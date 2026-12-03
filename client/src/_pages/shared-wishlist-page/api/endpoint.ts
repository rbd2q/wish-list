export const getSharedWishlistEndpoint = (token: string) => `/api/auth/shared/wishlist/${encodeURIComponent(token)}`;
