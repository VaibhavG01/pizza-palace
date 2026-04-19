import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  image: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Food', 'Interior', 'Events']
  },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Gallery', gallerySchema);
