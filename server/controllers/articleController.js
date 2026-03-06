const Article = require('../models/Article');

const getArticles = async (req, res) => {
    const articles = await Article.find({}).sort({ createdAt: -1 });
    res.json(articles);
};

const getArticleById = async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (article) {
        res.json(article);
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

const createArticle = async (req, res) => {
    const { title, content, author, image, tags } = req.body;
    const article = new Article({ title, content, author, image, tags });
    const createdArticle = await article.save();
    res.status(201).json(createdArticle);
};

const updateArticle = async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (article) {
        article.title = req.body.title || article.title;
        article.content = req.body.content || article.content;
        article.author = req.body.author || article.author;
        article.image = req.body.image || article.image;
        article.tags = req.body.tags || article.tags;
        const updatedArticle = await article.save();
        res.json(updatedArticle);
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

const deleteArticle = async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (article) {
        await article.deleteOne();
        res.json({ message: 'Article removed' });
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

module.exports = { getArticles, getArticleById, createArticle, updateArticle, deleteArticle };
