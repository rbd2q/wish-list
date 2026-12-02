import { Router } from 'express';

import * as CollectionController from '../controllers/CollectionController.js';
import { checkAuth } from '../utils/check-auth.js';

const router = Router();

router.use((req, res, next) => {
  res.set('Cache-Control', 'private, no-store');

  return next();
});
router.use(checkAuth);
router.get('/', CollectionController.getAll);
router.get('/:id/sharing', CollectionController.getSharing);
router.get('/:id', CollectionController.getOne);
router.post('/', CollectionController.create);
router.patch('/:id', CollectionController.update);
router.put('/:id/sharing', CollectionController.enableSharing);
router.delete('/:id/sharing', CollectionController.disableSharing);
router.delete('/:id', CollectionController.remove);

export default router;
