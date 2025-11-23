const User = require('../models/User');

const getMe = async (req, res) => {
  return res.json(req.user.toSafeObject());
};

const updateProfile = async (req, res) => {
  try {
    const fields = [
      'name',
      'skills',
      'education',
      'preferredDomain',
      'preferredLocation',
      'resumeLink',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        req.user[field] = req.body[field];
      }
    });

    await req.user.save();
    return res.json(req.user.toSafeObject());
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({ message: 'Unable to update profile' });
  }
};

const getStudents = async (_req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    return res.json(students);
  } catch (error) {
    console.error('Get students error:', error);
    return res.status(500).json({ message: 'Unable to load students' });
  }
};

const toggleBookmark = async (req, res) => {
  try {
    const { internshipId } = req.params;

    if (!internshipId) {
      return res.status(400).json({ message: 'Internship ID is required' });
    }

    const savedIds = req.user.savedInternships.map((id) => id.toString());
    if (savedIds.includes(internshipId)) {
      req.user.savedInternships = req.user.savedInternships.filter(
        (id) => id.toString() !== internshipId
      );
    } else {
      req.user.savedInternships.push(internshipId);
    }

    await req.user.save();
    await req.user.populate('savedInternships');
    return res.json({
      savedInternships: req.user.savedInternships,
    });
  } catch (error) {
    console.error('Bookmark error:', error);
    return res.status(500).json({ message: 'Unable to update bookmark' });
  }
};

const getBookmarks = async (req, res) => {
  try {
    await req.user.populate('savedInternships');
    return res.json(req.user.savedInternships);
  } catch (error) {
    console.error('Get bookmarks error:', error);
    return res.status(500).json({ message: 'Unable to load bookmarks' });
  }
};

module.exports = {
  getMe,
  updateProfile,
  getStudents,
  toggleBookmark,
  getBookmarks,
};
