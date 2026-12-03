export const navigationConfig = {
  home: '/',
  auth: '/auth',
  wishlist: '/wish-list',
  wish: (id: string) => `/wish-list/${encodeURIComponent(id)}`,
  editWish: (id: string, from?: string) => {
    const path = `/wish-list/${encodeURIComponent(id)}/edit`;

    return from ? `${path}?${new URLSearchParams({ from })}` : path;
  },
  addWish: '/wish-list/add',
  collections: '/collections',
  sharedWishlist: (token: string) => `/shared/wishlist/${encodeURIComponent(token)}`,
  collection: (id: string) => `/collections/${encodeURIComponent(id)}`,
  addWishToCollection: (id: string) => `/wish-list/add?collectionId=${encodeURIComponent(id)}`,
  newCollection: '/collections/new',
  editCollection: (id: string) => `/collections/${encodeURIComponent(id)}/edit`,
  ideas: '/ideas',
  profile: '/profile',
  editProfile: '/profile/edit',
} as const;
