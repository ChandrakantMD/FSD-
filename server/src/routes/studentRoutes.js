const express = require('express');
const {
  getMe,
  updateProfile,
  getStudents,
  toggleBookmark,
  getBookmarks,
} = require('../controllers/studentController');
const { requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/me', getMe);
router.put('/me', updateProfile);
router.get('/bookmarks', getBookmarks);
router.post('/bookmarks/:internshipId', toggleBookmark);
router.get('/', requireRole('admin'), getStudents);

module.exports = router;
