import mongoose from 'mongoose';

// The wish ID is the primary key, so MongoDB can store only one reservation per wish.
const schema = new mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, ref: 'Wish', required: true },
  guestHash: { type: String, required: true },
});

export default mongoose.model('WishReservation', schema);
