import express from 'express';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';
import { getStats } from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats', auth, admin, getStats);

export default router;
