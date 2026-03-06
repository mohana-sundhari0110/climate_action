const express = require('express');
const router = express.Router();
const { getEvents, createEvent, registerForEvent, deleteEvent } = require('../controllers/eventController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getEvents).post(protect, admin, createEvent);
router.route('/:id/register').post(protect, registerForEvent);
router.route('/:id').delete(protect, admin, deleteEvent);

module.exports = router;
