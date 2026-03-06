import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Calendar, MapPin, CheckCircle2, Loader2, Image as ImageIcon } from 'lucide-react';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await api.get('/events');
                setEvents(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const handleRegister = async (eventId) => {
        setRegistering(eventId);
        try {
            await api.post(`/events/${eventId}/register`);
            alert('Registered successfully!');
            // Refresh list or update local state
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to register');
        } finally {
            setRegistering(null);
        }
    };

    if (loading) return <div className="text-center py-20">Loading events...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-8">Environmental Events</h1>
            <div className="grid md:grid-cols-2 gap-8">
                {events.map((event) => (
                    <div key={event._id} className="card flex flex-col md:flex-row gap-6">
                        <div className="w-full md:w-48 h-48 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                            {event.image ? (
                                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <ImageIcon className="w-12 h-12" />
                                </div>
                            )}
                        </div>
                        <div className="flex-grow">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">{event.title}</h2>
                            <p className="text-slate-600 mb-4 line-clamp-2">{event.description}</p>
                            <div className="space-y-2 mb-6">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Calendar className="w-4 h-4 text-primary-600" />
                                    {new Date(event.date).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <MapPin className="w-4 h-4 text-primary-600" />
                                    {event.location}
                                </div>
                            </div>
                            <button
                                onClick={() => handleRegister(event._id)}
                                disabled={registering === event._id}
                                className="w-full btn-primary flex items-center justify-center gap-2"
                            >
                                {registering === event._id ? <Loader2 className="animate-spin" /> : 'Register Now'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {events.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                    <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No events scheduled at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default Events;
