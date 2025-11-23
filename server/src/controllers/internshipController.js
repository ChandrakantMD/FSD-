const Internship = require('../models/Internship');

const buildFilters = (query) => {
  const filters = {};

  if (query.location) {
    filters.location = { $regex: query.location, $options: 'i' };
  }

  if (query.domain) {
    filters.domain = { $regex: query.domain, $options: 'i' };
  }

  if (query.duration) {
    filters.duration = { $regex: query.duration, $options: 'i' };
  }

  if (query.search) {
    filters.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { company: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } },
      { requiredSkills: { $regex: query.search, $options: 'i' } },
    ];
  }

  return filters;
};

const createInternship = async (req, res) => {
  try {
    const internship = await Internship.create({
      ...req.body,
      createdBy: req.user._id,
    });
    return res.status(201).json(internship);
  } catch (error) {
    console.error('Create internship error:', error);
    return res.status(500).json({ message: 'Unable to create internship' });
  }
};

const getInternships = async (req, res) => {
  try {
    const filters = buildFilters(req.query);
    const internships = await Internship.find(filters).sort({ createdAt: -1 });
    return res.json(internships);
  } catch (error) {
    console.error('Get internships error:', error);
    return res.status(500).json({ message: 'Unable to load internships' });
  }
};

const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    return res.json(internship);
  } catch (error) {
    console.error('Get internship error:', error);
    return res.status(500).json({ message: 'Unable to load internship' });
  }
};

const updateInternship = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    return res.json(internship);
  } catch (error) {
    console.error('Update internship error:', error);
    return res.status(500).json({ message: 'Unable to update internship' });
  }
};

const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    return res.status(204).send();
  } catch (error) {
    console.error('Delete internship error:', error);
    return res.status(500).json({ message: 'Unable to delete internship' });
  }
};

module.exports = {
  createInternship,
  getInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
};
