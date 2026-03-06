import React, { useState } from 'react';
import api from '../utils/api';
import { Zap, Car, Lightbulb, Trash2, Calculator, ArrowRight, Loader2 } from 'lucide-react';

const CarbonCalculator = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        transport: '',
        electricity: '',
        waste: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/carbon/calculate', formData);
            setResult(data.footprint);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Carbon Footprint Calculator</h1>
                <p className="text-slate-600">Understand your environmental impact and find ways to improve.</p>
            </div>

            {!result ? (
                <div className="card">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {step === 1 && (
                            <div className="space-y-4">
                                <div className="bg-primary-50 p-4 rounded-2xl inline-block mb-4">
                                    <Car className="text-primary-600 w-8 h-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">Transport</h2>
                                <p className="text-slate-500">How many kilometers do you travel by car per day on average?</p>
                                <input
                                    type="number"
                                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                    placeholder="Enter km (e.g. 25)"
                                    value={formData.transport}
                                    onChange={(e) => setFormData({ ...formData, transport: e.target.value })}
                                    required
                                />
                                <button type="button" onClick={() => setStep(2)} className="w-full btn-primary py-4 flex items-center justify-center gap-2">
                                    Next Step <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="bg-primary-50 p-4 rounded-2xl inline-block mb-4">
                                    <Lightbulb className="text-primary-600 w-8 h-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">Electricity</h2>
                                <p className="text-slate-500">What is your average monthly electricity usage in kWh?</p>
                                <input
                                    type="number"
                                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                    placeholder="Enter kWh (e.g. 150)"
                                    value={formData.electricity}
                                    onChange={(e) => setFormData({ ...formData, electricity: e.target.value })}
                                    required
                                />
                                <div className="flex gap-4">
                                    <button type="button" onClick={() => setStep(1)} className="flex-1 bg-slate-100 py-4 rounded-xl font-bold text-slate-600">Back</button>
                                    <button type="button" onClick={() => setStep(3)} className="flex-1 btn-primary py-4">Next Step</button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-4">
                                <div className="bg-primary-50 p-4 rounded-2xl inline-block mb-4">
                                    <Trash2 className="text-primary-600 w-8 h-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">Waste</h2>
                                <p className="text-slate-500">How many kg of waste does your household produce per week?</p>
                                <input
                                    type="number"
                                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                    placeholder="Enter kg (e.g. 5)"
                                    value={formData.waste}
                                    onChange={(e) => setFormData({ ...formData, waste: e.target.value })}
                                    required
                                />
                                <div className="flex gap-4">
                                    <button type="button" onClick={() => setStep(2)} className="flex-1 bg-slate-100 py-4 rounded-xl font-bold text-slate-600">Back</button>
                                    <button type="submit" disabled={loading} className="flex-1 btn-primary py-4 flex items-center justify-center gap-2">
                                        {loading ? <Loader2 className="animate-spin" /> : 'Calculate My Footprint'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            ) : (
                <div className="card text-center py-12 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-2 bg-primary-600"></div>
                    <div className="bg-primary-100 p-6 rounded-full inline-block mb-6 text-primary-600">
                        <Zap className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-2">Your Monthly Footprint</h2>
                    <p className="text-6xl font-black text-primary-600 mb-6">{Math.round(result)} <span className="text-2xl font-bold text-slate-400">kg CO2</span></p>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto">This is an estimate based on your provided data. Check your dashboard for insights on how to reduce it.</p>
                    <button onClick={() => setResult(null)} className="btn-primary">Recalculate</button>
                </div>
            )}
        </div>
    );
};

export default CarbonCalculator;
