import express, { Router } from 'express';

import { MAX_PROFILE_MULTIPART_BYTES } from '../config/profile-upload.js';
import * as UserController from '../controllers/UserController.js';
import { profilePhotoUploadRateLimiter } from '../middleware/rate-limits.js';
import { checkAuth } from '../utils/check-auth.js';

const router = Router();

// api/users/current
router.get('/current', checkAuth, UserController.getCurrentUser);
router.patch(
  '/current',
  checkAuth,
  profilePhotoUploadRateLimiter,
  express.raw({ type: 'multipart/form-data', limit: MAX_PROFILE_MULTIPART_BYTES }),
  UserController.updateCurrentUser,
);
router.get('/current/stats', checkAuth, UserController.getCurrentUserStats);

export default router;
