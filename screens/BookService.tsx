import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookService: React.FC = () => {
    const navigate = useNavigate();
    const [serviceLocation, setServiceLocation] = useState<'office' | 'mobile'>('office');
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [showReview, setShowReview] = useState(false);

    const services = [
        { id: 'oil', icon: 'oil_barrel', label: 'Oil Change', price: 850, time: 45 },
        { id: 'brakes', icon: 'manufacturing', label: 'Brake Service', price: 450, time: 120 },
        { id: 'scan', icon: 'bug_report', label: 'Diagnostic Scan', price: 200, time: 15 },
        { id: 'inspection', icon: 'search_check', label: 'Full Inspection', price: 300, time: 60 },
    ];

    const toggleService = (id: string) => {
        setSelectedServices(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    // Derived logic
    const selectedServiceObjects = services.filter(s => selectedServices.includes(s.id));
    const subtotal = selectedServiceObjects.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = selectedServiceObjects.reduce((sum, s) => sum + s.time, 0);
    const serviceFee = 50;
    const total = subtotal + serviceFee;

    const formatTime = (minutes: number) => {
        if (minutes < 60) return `${minutes}m`;
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    };

    if (showReview && selectedServices.length > 0) {
        return (
            <div className="min-h-screen bg-brand-navy text-white pb-24">
                {/* Header */}
                <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center gap-4">
                    <button onClick={() => setShowReview(false)} className="p-1 rounded-full hover:bg-white/10">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h2 className="font-bold text-lg">Review Booking</h2>
                </div>

                <div className="max-w-md mx-auto p-4 flex flex-col gap-6">
                    <div className="bg-brand-dark border border-white/10 rounded-2xl p-6">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Booking Summary</h3>

                        <div className="flex flex-col gap-6">
                            {selectedServiceObjects.map((s, idx) => (
                                <React.Fragment key={s.id}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-xs text-slate-500 mb-1">Service {idx + 1}</p>
                                            <p className="font-bold text-lg text-white">{s.label}</p>
                                            <p className="text-sm text-slate-400">{formatTime(s.time)}</p>
                                        </div>
                                        <div className="w-12 h-12 rounded-xl bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                                            <span className="material-symbols-outlined text-xl">{s.icon}</span>
                                        </div>
                                    </div>
                                    <div className="h-px bg-white/10"></div>
                                </React.Fragment>
                            ))}

                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs text-slate-500 mb-1">Total Estimated Time</p>
                                    <p className="font-bold text-white">{formatTime(totalDuration)}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
                                    <span className="material-symbols-outlined">schedule</span>
                                </div>
                            </div>

                            <div className="h-px bg-white/10"></div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs text-slate-500 mb-1">Location</p>
                                    <p className="font-bold text-white">{serviceLocation === 'office' ? 'Visit Office' : 'Mobile Service'}</p>
                                    <p className="text-sm text-slate-400">47 Auto Main Workshop</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
                                    <span className="material-symbols-outlined">store</span>
                                </div>
                            </div>

                            <div className="h-px bg-white/10"></div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs text-slate-500 mb-1">Date & Time</p>
                                    <p className="font-bold text-white">Tomorrow, 10:00 AM</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
                                    <span className="material-symbols-outlined">calendar_month</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-brand-dark border border-white/10 rounded-2xl p-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-slate-400">Subtotal</span>
                            <span className="font-bold text-white">K{subtotal}</span>
                        </div>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-slate-400">Service Fee</span>
                            <span className="font-bold text-white">K{serviceFee}</span>
                        </div>
                        <div className="h-px bg-white/10 my-2"></div>
                        <div className="flex justify-between items-center mt-2">
                            <span className="font-bold text-lg text-white">Total</span>
                            <span className="font-bold text-2xl text-brand-teal">K{total}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/garage')}
                        className="mt-4 w-full bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                        Confirm Booking <span className="material-symbols-outlined">check_circle</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="font-bold text-lg">Book Service</h2>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-8">

                {/* Location Selection */}
                <section>
                    <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider mb-3">Service Location</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => setServiceLocation('office')}
                            className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${serviceLocation === 'office'
                                    ? 'bg-brand-teal/10 border-brand-teal text-brand-teal'
                                    : 'bg-brand-dark border-white/10 text-slate-400 hover:border-white/30'
                                }`}
                        >
                            <span className="material-symbols-outlined text-3xl">store</span>
                            <span className="font-bold">Visit Office</span>
                        </button>
                        <div className="relative opacity-60 grayscale cursor-not-allowed">
                            <div className="absolute top-2 right-2 bg-brand-coral text-white text-[9px] font-bold px-1.5 py-0.5 rounded">SOON</div>
                            <button
                                disabled
                                className="w-full h-full p-4 rounded-xl border-2 border-white/10 bg-brand-dark flex flex-col items-center gap-2 text-slate-500"
                            >
                                <span className="material-symbols-outlined text-3xl">local_shipping</span>
                                <span className="font-bold">Mobile Service</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Service Selection */}
                <section>
                    <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider mb-3">Select Service(s)</h3>
                    <div className="flex flex-col gap-3">
                        {services.map(service => {
                            const isSelected = selectedServices.includes(service.id);
                            return (
                                <button
                                    key={service.id}
                                    onClick={() => toggleService(service.id)}
                                    className={`p-4 rounded-xl border flex items-center justify-between transition-all ${isSelected
                                            ? 'bg-brand-dark border-brand-teal shadow-[0_0_15px_rgba(3,127,139,0.2)]'
                                            : 'bg-brand-dark border-white/10 hover:border-white/30'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-brand-teal border-brand-teal text-white' : 'border-slate-500'}`}>
                                            {isSelected && <span className="material-symbols-outlined text-sm">check</span>}
                                        </div>
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? 'bg-brand-teal/20 text-brand-teal' : 'bg-white/10 text-slate-300'}`}>
                                            <span className="material-symbols-outlined">{service.icon}</span>
                                        </div>
                                        <div className="text-left">
                                            <h4 className={`font-bold ${isSelected ? 'text-white' : 'text-slate-200'}`}>{service.label}</h4>
                                            <p className="text-xs text-slate-400">{formatTime(service.time)} • Professional Service</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-brand-teal">K{service.price}</span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Date & Time (Placeholder) */}
                <section>
                    <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider mb-3">Preferred Time</h3>
                    <div className="bg-brand-dark border border-white/10 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-teal">calendar_month</span>
                            <div>
                                <p className="font-bold">Tomorrow, 10:00 AM</p>
                                <p className="text-xs text-slate-400">Next available slot</p>
                            </div>
                        </div>
                        <button className="text-sm font-bold text-brand-teal hover:underline">Change</button>
                    </div>
                </section>

                {/* Proceed Button */}
                <button
                    disabled={selectedServices.length === 0}
                    onClick={() => setShowReview(true)}
                    className="mt-4 w-full bg-brand-teal hover:bg-brand-teal/90 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                    Review Booking ({selectedServices.length}) <span className="material-symbols-outlined">arrow_forward</span>
                </button>

            </main>
        </div>
    );
};

export default BookService;
