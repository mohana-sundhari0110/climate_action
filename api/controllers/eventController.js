const Event = require('../models/Event');

const getEvents = async (req, res) => {
    const events = await Event.find({}).sort({ date: 1 });
    res.json(events);
};

const createEvent = async (req, res) => {
    const { title, description, date, location, image } = req.body;
    const event = new Event({ title, description, date, location, image });
    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
};

const registerForEvent = async (req, res) => {
    const event = await Event.findById(req.params.id);
    if (event) {
        if (event.participants.includes(req.user._id)) {
            return res.status(400).json({ message: 'User already registered' });
        }
        event.participants.push(req.user._id);
        await event.save();
        res.json({ message: 'Registered successfully' });
    } else {
        res.status(404).json({ message: 'Event not found' });
    }
};

const deleteEvent = async (req, res) => {
    const event = await Event.findById(req.params.id);
    if (event) {
        await event.deleteOne();
        res.json({ message: 'Event removed' });
    } else {
        res.status(404).json({ message: 'Event not found' });
    }
};

module.exports = { getEvents, createEvent, registerForEvent, deleteEvent };
