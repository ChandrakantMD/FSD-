const express = require('express');
const {
  createInternship,
  getInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
} = require('../controllers/internshipController');
const { requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', getInternships);
router.get('/:id', getInternshipById);
router.post('/', requireRole('admin'), createInternship);
router.put('/:id', requireRole('admin'), updateInternship);
router.delete('/:id', requireRole('admin'), deleteInternship);

module.exports = router;
