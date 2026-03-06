import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Trophy, TrendingUp, Activity, Zap } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const Dashboard = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get('/auth/profile');
                setProfile(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <div className="text-center py-20">Loading dashboard...</div>;

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Eco Points Earned',
                data: [65, 59, 80, 81, 56, 55],
                backgroundColor: 'rgba(34, 197, 94, 0.6)',
                borderColor: 'rgb(34, 197, 94)',
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Welcome back, {user.name}!</h1>
                <p className="text-slate-600">Your sustainable actions are making a difference.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="card bg-primary-600 text-white border-0">
                    <Trophy className="w-10 h-10 mb-4 opacity-80" />
                    <h3 className="text-slate-100 uppercase tracking-wider text-xs font-bold mb-1">Total Eco Points</h3>
                    <p className="text-4xl font-black">{profile?.ecoPoints || 0}</p>
                </div>
                <div className="card">
                    <Zap className="w-10 h-10 text-primary-600 mb-4" />
                    <h3 className="text-slate-500 uppercase tracking-wider text-xs font-bold mb-1">Carbon Footprint</h3>
                    <p className="text-4xl font-black text-slate-800">{profile?.carbonFootprint?.total ? Math.round(profile.carbonFootprint.total) : '0'} kg</p>
                </div>
                <div className="card">
                    <Activity className="w-10 h-10 text-primary-600 mb-4" />
                    <h3 className="text-slate-500 uppercase tracking-wider text-xs font-bold mb-1">Activities Logged</h3>
                    <p className="text-4xl font-black text-slate-800">{profile?.activities?.length || 0}</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="card">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <TrendingUp className="text-primary-600 w-5 h-5" /> Activity Progress
                    </h3>
                    <div className="h-64">
                        <Bar options={{ maintainAspectRatio: false }} data={chartData} />
                    </div>
                </div>
                <div className="card">
                    <h3 className="text-xl font-bold text-slate-800 mb-6">Recent Activities</h3>
                    <div className="space-y-4">
                        {profile?.activities?.slice(-5).reverse().map((act, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-slate-800">Activity Logged</p>
                                    <p className="text-xs text-slate-500">{new Date(act.date).toLocaleDateString()}</p>
                                </div>
                                <span className="text-primary-600 font-bold">+{act.points} pts</span>
                            </div>
                        ))}
                        {profile?.activities?.length === 0 && (
                            <p className="text-slate-500 text-center py-8">No activities logged yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
