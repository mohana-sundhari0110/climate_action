const express = require('express');
const router = express.Router();
const { calculateCarbonFootprint } = require('../controllers/carbonController');
const { protect } = require('../middleware/authMiddleware');

router.post('/calculate', protect, calculateCarbonFootprint);

module.exports = router;
