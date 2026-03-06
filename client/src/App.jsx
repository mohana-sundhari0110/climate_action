import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Articles from './pages/Articles';
import Activities from './pages/Activities';
import Events from './pages/Events';
import CarbonCalculator from './pages/CarbonCalculator';
import Leaderboard from './pages/Leaderboard';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/articles" element={<Articles />} />
                            <Route path="/activities" element={<ProtectedRoute><Activities /></ProtectedRoute>} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/calculator" element={<ProtectedRoute><CarbonCalculator /></ProtectedRoute>} />
                            <Route path="/leaderboard" element={<Leaderboard />} />
                            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
                        </Routes>
                    </main>
                    <footer className="bg-slate-900 text-white py-12">
                        <div className="max-w-7xl mx-auto px-4 text-center">
                            <p className="text-slate-400">© 2026 Climate Action Hub. All rights reserved.</p>
                        </div>
                    </footer>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
