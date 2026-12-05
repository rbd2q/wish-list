import apiErrors from './api-errors.json';
import app from './app.json';
import auth from './auth.json';
import collections from './collections.json';
import common from './common.json';
import ideas from './ideas.json';
import navigation from './navigation.json';
import profile from './profile.json';
import sharedWishlist from './shared-wishlist.json';
import wishes from './wishes.json';

const messages = {
  ...apiErrors,
  ...app,
  ...auth,
  ...collections,
  ...common,
  ...ideas,
  ...navigation,
  ...profile,
  ...sharedWishlist,
  ...wishes,
};

export default messages;
