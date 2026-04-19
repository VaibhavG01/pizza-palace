import express from 'express';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/authMiddleware.js';
import sendEmail from '../utils/sendEmail.js';

const router = express.Router();

// Get all bookings (admin)
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ date: 1, time: 1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Create a booking (public)
router.post('/', async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    
    // Trigger Email notification to Admin and Customer
    try {
      await sendEmail({
        to: booking.email,
        subject: 'Reservation Request Received - Pizza Palace',
        html: `<h2>Hello ${booking.name},</h2>
               <p>We have successfully received your reservation request for <strong>${booking.guests} guests</strong> on <strong>${new Date(booking.date).toLocaleDateString()}</strong> at <strong>${booking.time}</strong>.</p>
               <p>We are currently reviewing your request and will send a confirmation shortly.</p>
               <p>Thank you for choosing Pizza Palace!</p>`
      });
    } catch (err) { console.error("Email error block bypassed:", err); }

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update booking status (admin)
router.put('/:id/status', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    booking.status = req.body.status;
    const updatedBooking = await booking.save();
    
    // Trigger confirmation or cancellation email
    try {
      if (booking.status === 'confirmed') {
        await sendEmail({
          to: booking.email,
          subject: 'Reservation Confirmed! - Pizza Palace',
          html: `<div style="text-align: center;">
                   <h2 style="color: #4CAF50;">Reservation Confirmed!</h2>
                   <p>Hi ${booking.name},</p>
                   <p>Your table for <strong>${booking.guests} guests</strong> on <strong>${new Date(booking.date).toLocaleDateString()}</strong> at <strong>${booking.time}</strong> is ready for you!</p>
                   <p>We look forward to serving you.</p>
                 </div>`
        });
      } else if (booking.status === 'cancelled') {
        await sendEmail({
          to: booking.email,
          subject: 'Reservation Cancelled - Pizza Palace',
          html: `<h2>Reservation Update</h2>
                 <p>Hi ${booking.name},</p>
                 <p>Unfortunately, we cannot accommodate your reservation request for ${new Date(booking.date).toLocaleDateString()} at ${booking.time}.</p>
                 <p>Your reservation has been cancelled. Please contact us for further assistance.</p>`
        });
      }
    } catch (err) { console.error("Email error block bypassed:", err); }

    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    await booking.deleteOne();
    res.json({ message: 'Booking removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
