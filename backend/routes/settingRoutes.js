import express from 'express';
import Setting from '../models/Setting.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get settings (public, because frontend needs phone/address/hours)
router.get('/', async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({}); // Create default if none exists
    }
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update settings (admin)
router.put('/', protect, async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = new Setting(req.body);
    } else {
      Object.assign(setting, req.body);
    }
    const updatedSetting = await setting.save();
    res.json(updatedSetting);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
