import mongoose from 'mongoose';

import { DEFAULT_CURRENCY } from '../constants/currencies.js';

const schema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  preferredCurrency: { type: String, required: true, default: DEFAULT_CURRENCY },
  avatarUrl: { type: String },
  avatarPublicId: { type: String },
  birthDate: { type: String },
  phone: { type: String },
  wishes: [{ type: mongoose.Types.ObjectId, ref: 'Wish' }],
});

export default mongoose.model('User', schema);
