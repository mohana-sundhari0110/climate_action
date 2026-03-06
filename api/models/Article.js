const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String, default: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b' },
    tags: [String],
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);
