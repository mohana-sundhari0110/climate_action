import React from 'react';
import { Link } from 'react-router-dom';
import { MoveRight, TreeDeciduous, Zap, Globe, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <header className="relative py-20 lg:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary-600 uppercase bg-primary-50 rounded-full">
                                Sustainable Future Starts Here
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                                Small Actions, <br />
                                <span className="text-primary-600">Big Impact.</span>
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 max-w-xl">
                                Join our community of climate advocates. Track your eco-activities, calculate your footprint, and participate in events to make a difference.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/register" className="btn-primary py-4 px-8 text-lg text-center">
                                    Get Started
                                </Link>
                                <Link to="/articles" className="inline-flex items-center justify-center gap-2 py-4 px-8 text-lg font-bold text-slate-700 hover:text-primary-600 transition">
                                    Learn More <MoveRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="mt-12 lg:mt-0 relative"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop"
                                alt="Forest"
                                className="rounded-3xl shadow-2xl relative z-10"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 z-20">
                                <div className="bg-primary-100 p-3 rounded-full">
                                    <TreeDeciduous className="text-primary-600 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xl font-bold text-slate-800">12,450+</p>
                                    <p className="text-sm text-slate-500 uppercase tracking-wide">Trees Planted</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">How it Works</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Our platform provides tools to help you understand and improve your environmental impact through simple daily actions.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Track Activities', desc: 'Log your eco-friendly actions like tree planting, recycling, or using public transport.', icon: TreeDeciduous, path: '/activities' },
                            { title: 'Carbon Footprint', desc: 'Calculate your monthly carbon output and get tips on how to reduce it effectively.', icon: Zap, path: '/calculator' },
                            { title: 'Join Events', desc: 'Find local environmental events and connect with others in the sustainability community.', icon: Globe, path: '/events' },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="card flex flex-col items-center cursor-pointer group"
                            >
                                <Link to={feature.path} className="flex flex-col items-center text-center">
                                    <div className="bg-primary-50 p-4 rounded-2xl mb-6 group-hover:bg-primary-100 transition-colors">
                                        <feature.icon className="text-primary-600 w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-600 transition-colors">{feature.title}</h3>
                                    <p className="text-slate-600">{feature.desc}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
