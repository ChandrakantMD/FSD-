const express = require('express');
const { getStudentRecommendations } = require('../controllers/recommendationController');

const router = express.Router();

router.get('/', getStudentRecommendations);

module.exports = router;
