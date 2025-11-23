import express from 'express';
import { addCar, getAvailableCars } from '../controllers/carController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', auth, addCar);
router.get('/', auth, getAvailableCars);

export default router;
