import express from 'express';
import { createSpot, getSpots, updateSpot, deleteSpot, toggleAvailability } from '../controllers/parkingController.js';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';

const router = express.Router();

router.post('/', auth, admin, createSpot);
router.get('/', auth, getSpots);
router.put('/:id', auth, admin, updateSpot);
router.delete('/:id', auth, admin, deleteSpot);
router.patch('/:id/toggle', auth, admin, toggleAvailability);

export default router;
