import './config/environment.js';

import dns from 'dns';
import { once } from 'node:events';
import cookieParser from 'cookie-parser';
dns.setDefaultResultOrder('ipv4first');

import config from 'config';
import express from 'express';
import mongoose from 'mongoose';

import { csrfProtection } from './middleware/csrf-protection.js';
import { handleApiError } from './errors/http-error.js';
import AnalyticsRoutes from './routes/analytics-routes.js';
import AuthRoutes from './routes/auth-routes.js';
import CollectionRoutes from './routes/collection-routes.js';
import SharedWishlistRoutes from './routes/shared-wishlist-routes.js';
import UserRoutes from './routes/users-routes.js';
import WishRoutes from './routes/wish-routes.js';
import { startPendingWishImageCleanup } from './services/wish-images.js';

const app = express();

app.use('/api', cookieParser());
app.use('/api', csrfProtection);
app.use(express.json({ extended: true }));

app.use('/api/auth/shared/wishlist', SharedWishlistRoutes);
app.use('/api/auth', AuthRoutes);
app.use('/api/users', UserRoutes);
app.use('/api/wish', WishRoutes);
app.use('/api/analytics', AnalyticsRoutes);
app.use('/api/collections', CollectionRoutes);
app.use(handleApiError);

const PORT = config.get('port') || 8000;

async function start() {
  try {
    await mongoose.connect(config.get('mongo_uri'), {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });
    const server = app.listen(PORT);
    await once(server, 'listening');

    console.log(`APP HAS BEEN STARTED ON PORT ${PORT}`);
    startPendingWishImageCleanup();
  } catch (e) {
    console.log('Server error', e.message);
    process.exit(1);
  }
}

start();
