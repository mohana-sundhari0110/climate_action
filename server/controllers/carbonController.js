const User = require('../models/User');

const calculateCarbonFootprint = async (req, res) => {
    const { transport, electricity, waste } = req.body;

    // Simple mock calculation
    // transport (km per day) * 0.2
    // electricity (kWh per month) * 0.5
    // waste (kg per week) * 0.1

    const footprint = (transport * 0.2 * 30) + (electricity * 0.5) + (waste * 0.1 * 4);

    const user = await User.findById(req.user._id);
    if (user) {
        user.carbonFootprint = {
            total: footprint,
            lastCalculated: new Date()
        };
        await user.save();
        res.json({ footprint });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

module.exports = { calculateCarbonFootprint };
