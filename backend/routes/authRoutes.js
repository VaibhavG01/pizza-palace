import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
      });

      res.json({
        _id: user._id,
        email: user.email,
        role: user.role,
        token,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Seed admin route (temporary for setup)
router.post('/seed', async (req, res) => {
  try {
    const adminExists = await User.findOne({ email: 'admin@pizzapalace.com' });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await User.create({
      email: 'admin@pizzapalace.com',
      password: 'password123',
      role: 'admin'
    });

    res.status(201).json({ message: 'Admin created successfully', email: admin.email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
