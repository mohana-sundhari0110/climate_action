import React, { useState } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { TreeDeciduous, Package, Train, Recycle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ACTIVITIES = [
    { name: 'Planting trees', points: 50, icon: TreeDeciduous, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Reducing plastic usage', points: 20, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Using public transport', points: 30, icon: Train, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Recycling waste', points: 25, icon: Recycle, color: 'text-orange-600', bg: 'bg-orange-50' },
];

const Activities = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(null);
    const [message, setMessage] = useState('');

    const logActivity = async (activityName) => {
        setLoading(activityName);
        setMessage('');
        try {
            await api.post('/activities/log', { activityName });
            setMessage(`Successfully logged: ${activityName}!`);
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Eco Activity Tracker</h1>
                <p className="text-slate-600">Log your daily eco-friendly actions and earn Eco Points!</p>
            </div>

            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-100 text-green-700 p-4 rounded-xl mb-8 flex items-center gap-2 font-medium"
                >
                    <CheckCircle2 className="w-5 h-5" /> {message}
                </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                {ACTIVITIES.map((activity) => (
                    <div key={activity.name} className="card flex items-center gap-6 group">
                        <div className={`${activity.bg} p-4 rounded-2xl`}>
                            <activity.icon className={`${activity.color} w-8 h-8`} />
                        </div>
                        <div className="flex-grow">
                            <h3 className="text-xl font-bold text-slate-800">{activity.name}</h3>
                            <p className="text-primary-600 font-bold">+{activity.points} Eco Points</p>
                        </div>
                        <button
                            onClick={() => logActivity(activity.name)}
                            disabled={loading === activity.name}
                            className="btn-primary"
                        >
                            {loading === activity.name ? <Loader2 className="animate-spin w-5 h-5" /> : 'Log Activity'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Activities;
