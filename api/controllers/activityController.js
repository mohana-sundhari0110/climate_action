const User = require('../models/User');
const Activity = require('../models/Activity');

// Points for activities
const ACTIVITY_POINTS = {
    'Planting trees': 50,
    'Reducing plastic usage': 20,
    'Using public transport': 30,
    'Recycling waste': 25
};

const logActivity = async (req, res) => {
    const { activityName, description } = req.body;
    const points = ACTIVITY_POINTS[activityName] || 10;

    try {
        const activity = await Activity.create({
            userId: req.user._id,
            activityType: activityName,
            description: description || activityName,
            points: points,
            date: new Date()
        });

        const user = await User.findById(req.user._id);
        if (user) {
            user.ecoPoints += points;
            await user.save();
            res.status(201).json({ message: 'Activity logged', activity, ecoPoints: user.ecoPoints });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getLeaderboard = async (req, res) => {
    const topUsers = await User.find({})
        .sort({ ecoPoints: -1 })
        .limit(10)
        .select('name ecoPoints');
    res.json(topUsers);
};

module.exports = { logActivity, getLeaderboard };
