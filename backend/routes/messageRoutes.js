import express from 'express';
import Message from '../models/Message.js';
import { protect } from '../middleware/authMiddleware.js';
import sendEmail from '../utils/sendEmail.js';

const router = express.Router();

// Get all messages (admin)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find({}).sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Submit a message (public)
router.post('/', async (req, res) => {
  try {
    const message = await Message.create(req.body);
    
    // Auto-reply to customer
    try {
      await sendEmail({
        to: message.email,
        subject: 'We received your message - Pizza Palace',
        html: `<h2>Hi ${message.name},</h2>
               <p>Thanks for reaching out to Pizza Palace. We have received your message:</p>
               <blockquote style="font-style: italic; border-left: 4px solid #D32F2F; padding-left: 10px;">${message.message}</blockquote>
               <p>Our team will get back to you soon.</p>`
      });
    } catch(err) { console.error('Email block bypassed') }

    res.status(201).json(message);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mark as read (admin)
router.put('/:id/read', protect, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });
    
    message.isRead = req.body.isRead;
    const updatedMessage = await message.save();
    res.json(updatedMessage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });

    await message.deleteOne();
    res.json({ message: 'Message removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
