import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  discount: { type: String, required: true }, // e.g., "20%", "₹150 OFF"
  expiryDate: { type: Date, required: true },
  couponCode: { type: String, required: true, uppercase: true },
  isActive: { type: Boolean, default: true },
  image: { type: String } // Optional banner
}, { timestamps: true });

export default mongoose.model('Offer', offerSchema);
