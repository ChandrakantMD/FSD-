import express from 'express';
import { createBooking, getUserBookings, completeBooking, triggerSOS } from '../controllers/bookingController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', auth, createBooking);
router.get('/', auth, getUserBookings);
router.patch('/:id/complete', auth, completeBooking);
router.post('/sos', auth, triggerSOS);

export default router;
