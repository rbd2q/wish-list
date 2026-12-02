import { Router } from 'express';

import * as SharedWishlistController from '../controllers/SharedWishlistController.js';
import { getRefreshSessionUserId } from '../services/session.js';
import { getAccessUserId } from '../utils/check-auth.js';

const router = Router();

router.use(async (req, res, next) => {
  res.set('Cache-Control', 'private, no-store');
  req.userId = getAccessUserId(req) ?? (await getRefreshSessionUserId(req));

  return next();
});

router.get('/:token', SharedWishlistController.getOne);
router.post('/:token/guest', SharedWishlistController.prepareGuest);
router.put('/:token/wishes/:wishId/reservation', SharedWishlistController.reserveWish);
router.delete('/:token/wishes/:wishId/reservation', SharedWishlistController.releaseWish);

export default router;
