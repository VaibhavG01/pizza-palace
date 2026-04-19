import express from 'express';
import MenuItem from '../models/MenuItem.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/menu
// @desc    Get all menu items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find({}).populate('category', 'name');
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   POST /api/menu
// @desc    Create a menu item
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  const { name, description, price, category, image, isVegetarian, isAvailable, isChefSpecial } = req.body;

  try {
    const menuItem = new MenuItem({
      name, description, price, category, image, isVegetarian, isAvailable, isChefSpecial
    });
    const createdItem = await menuItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/menu/:id
// @desc    Update a menu item
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    Object.assign(menuItem, req.body);
    const updatedItem = await menuItem.save();
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/menu/:id
// @desc    Delete a menu item
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    await menuItem.deleteOne();
    res.json({ message: 'Item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
