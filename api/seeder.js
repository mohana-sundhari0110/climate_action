const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Article = require('./models/Article');
const Event = require('./models/Event');

dotenv.config();

const articles = [
    {
        title: 'The Silent Crisis: Ocean Acidification',
        content: 'Ocean acidification is often called the "equally evil twin" of climate change. As the ocean absorbs CO2, it becomes more acidic, threatening marine life.',
        author: 'EcoExpert',
        image: 'https://images.unsplash.com/photo-1518131326442-121683d735cd?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'Renewable Energy: The Sun and Wind',
        content: 'Transitioning to renewable energy is the most effective way to reduce global carbon emissions. Solar and wind power are now cheaper than fossil fuels in most regions.',
        author: 'GreenTech',
        image: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'Sustainable Living: 10 Easy Tips',
        content: 'Living sustainably doesn\'t have to be hard. From reducing food waste to choosing local produce, here are 10 simple changes you can make today.',
        author: 'SustainableSam',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop'
    }
];

const events = [
    {
        title: 'City Tree Planting Drive',
        description: 'Join us this Saturday for a community tree planting event at Central Park. Help us plant 500 new saplings!',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        location: 'Central Park, NY',
        image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'Beach Cleanup Marathon',
        description: 'Spend your morning cleaning up our local coastline. Gloves and bags will be provided.',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        location: 'Westside Beach',
        image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80fafa5?q=80&w=2070&auto=format&fit=crop'
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding');

        await Article.deleteMany();
        await Article.insertMany(articles);
        console.log('Articles seeded');

        await Event.deleteMany();
        await Event.insertMany(events);
        console.log('Events seeded');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

seedData();
