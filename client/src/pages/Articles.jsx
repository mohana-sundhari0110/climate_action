import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { BookOpen, User, Calendar } from 'lucide-react';

const Articles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const { data } = await api.get('/articles');
                setArticles(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    if (loading) return <div className="text-center py-20">Loading articles...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-8">Climate Awareness</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                    <article key={article._id} className="card group overflow-hidden flex flex-col">
                        <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
                            <img
                                src={article.image}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-600 transition-colors">
                            {article.title}
                        </h2>
                        <p className="text-slate-600 mb-4 line-clamp-3 text-sm">
                            {article.content}
                        </p>
                        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {article.author}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(article.createdAt).toLocaleDateString()}</span>
                        </div>
                    </article>
                ))}
            </div>
            {articles.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                    <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No articles available yet. Check back soon!</p>
                </div>
            )}
        </div>
    );
};

export default Articles;
