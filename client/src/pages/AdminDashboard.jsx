import React from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();

    if (user?.role !== 'admin') {
        return <div className="p-10 text-center text-red-500 font-bold">Access Denied: Admin only.</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-slate-800 mb-8">Admin Dashboard</h1>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="card">
                    <h2 className="text-2xl font-bold mb-4">Manage Articles</h2>
                    <p className="text-slate-600 mb-4">Add, edit, or remove climate awareness articles.</p>
                    <button className="btn-primary w-full">Open Article Manager</button>
                </div>
                <div className="card">
                    <h2 className="text-2xl font-bold mb-4">Manage Events</h2>
                    <p className="text-slate-600 mb-4">Create and schedule environmental events.</p>
                    <button className="btn-primary w-full">Open Event Manager</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
