import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Articles', path: '/articles' },
        { name: 'Activities', path: '/activities' },
        { name: 'Events', path: '/events' },
        { name: 'Calculator', path: '/calculator' },
        { name: 'Leaderboard', path: '/leaderboard' },
    ];

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Leaf className="text-primary-600 w-8 h-8" />
                            <span className="text-xl font-bold text-slate-800">ClimateHub</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-4">
                        {navLinks.map((link) => (
                            <Link key={link.path} to={link.path} className="text-slate-600 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                                {link.name}
                            </Link>
                        ))}
                        {user ? (
                            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-200">
                                <Link to="/dashboard" className="flex items-center gap-1 text-slate-700 hover:text-primary-600">
                                    <User className="w-4 h-4" />
                                    <span className="text-sm font-medium">{user.name}</span>
                                </Link>
                                <button onClick={handleLogout} className="text-slate-500 hover:text-red-500">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4 ml-4">
                                <Link to="/login" className="text-slate-600 hover:text-primary-600 text-sm font-medium">Login</Link>
                                <Link to="/register" className="btn-primary">Register</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 px-2 pt-2 pb-3 space-y-1">
                    {navLinks.map((link) => (
                        <Link key={link.path} to={link.path} className="block text-slate-600 hover:bg-primary-50 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsOpen(false)}>
                            {link.name}
                        </Link>
                    ))}
                    {!user ? (
                        <>
                            <Link to="/login" className="block text-slate-600 px-3 py-2 hover:bg-primary-50">Login</Link>
                            <Link to="/register" className="block text-primary-600 px-3 py-2 font-bold hover:bg-primary-50">Register</Link>
                        </>
                    ) : (
                        <button onClick={handleLogout} className="w-full text-left text-red-500 px-3 py-2 hover:bg-red-50">Logout</button>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
