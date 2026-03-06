import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Trophy, Medal, Star } from 'lucide-react';

const Leaderboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const { data } = await api.get('/activities/leaderboard');
                setUsers(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    if (loading) return <div className="text-center py-20">Loading leaderboard...</div>;

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <Trophy className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Eco Leaderboard</h1>
                <p className="text-slate-600">Celebrating our top climate action contributors!</p>
            </div>

            <div className="card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rank</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Eco Points</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {users.map((user, index) => (
                            <tr key={index} className={index < 3 ? 'bg-primary-50/30' : ''}>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? 'bg-yellow-400 text-white' :
                                        index === 1 ? 'bg-slate-300 text-slate-700' :
                                            index === 2 ? 'bg-orange-300 text-white' : 'text-slate-400'
                                        }`}>
                                        {index + 1}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-bold text-slate-800">{user.name}</span>
                                    {index === 0 && <Star className="inline ml-2 text-yellow-500 w-4 h-4 fill-yellow-500" />}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="text-lg font-black text-primary-600">{user.ecoPoints}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div className="text-center py-20 text-slate-400">No data available yet.</div>
                )}
            </div>
        </div>
    );
};

export default Leaderboard;
