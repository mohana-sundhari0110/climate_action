const express = require('express');
const router = express.Router();
const { logActivity, getLeaderboard } = require('../controllers/activityController');
const { protect } = require('../middleware/authMiddleware');

router.post('/log', protect, logActivity);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
