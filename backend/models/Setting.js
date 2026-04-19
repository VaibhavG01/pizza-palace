import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  restaurantName: { type: String, default: 'Pizza Palace' },
  address: { type: String, default: 'Nagpur' },
  phone: { type: String, default: '+91 00000 00000' },
  whatsapp: { type: String, default: '+91 00000 00000' },
  email: { type: String, default: 'info@pizzapalace.com' },
  workingHours: { type: String, default: 'Mon - Sun: 10:00 AM - 11:00 PM' },
  socialLinks: {
    facebook: { type: String, default: '' },
    instagram: { type: String, default: '' },
    twitter: { type: String, default: '' }
  }
}, { timestamps: true });

export default mongoose.model('Setting', settingSchema);
