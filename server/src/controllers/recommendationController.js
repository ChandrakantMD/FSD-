const Internship = require('../models/Internship');
const { getRecommendations } = require('../utils/recommendation');

const getStudentRecommendations = async (req, res) => {
  try {
    const internships = await Internship.find();
    const recommendations = getRecommendations(req.user, internships).map((item) => ({
      internship: item.internship,
      score: item.score,
      matchPercent: item.matchPercent,
    }));

    const limit = Number(req.query.limit) || 10;
    return res.json(recommendations.slice(0, limit));
  } catch (error) {
    console.error('Recommendation error:', error);
    return res.status(500).json({ message: 'Unable to compute recommendations' });
  }
};

module.exports = { getStudentRecommendations };
