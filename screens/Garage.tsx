import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Vehicle } from '../types';

const Garage: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useUser();

    // Default vehicle if none in profile
    const defaultVehicle: Vehicle = {
        id: 'default',
        make: 'Toyota',
        model: 'Vitz',
        year: 2018,
        odometer: 45000,
        fuelType: 'petrol'
    };

    const vehicle = user?.profile && 'vehicles' in user.profile && user.profile.vehicles.length > 0
        ? user.profile.vehicles[0]
        : defaultVehicle;

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-32">
            {/* Sticky Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined cursor-pointer" onClick={() => navigate(-1)}>arrow_back</span>
                    <div className="flex flex-col items-center leading-none select-none">
                        <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                        <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <span className="material-symbols-outlined" onClick={() => navigate('/book')}>calendar_month</span>
                    <span className="material-symbols-outlined" onClick={() => navigate('/notifications')}>notifications</span>
                    <span className="material-symbols-outlined" onClick={() => navigate('/profile')}>person</span>
                </div>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Main Car Card */}
                <div className="bg-brand-dark rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <div className="h-48 relative bg-gray-800">
                        <img src="https://images.unsplash.com/photo-1623869675781-80aa31012a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="My Car" />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">My Garage</p>
                                <h1 className="text-2xl font-bold">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/20 flex items-center gap-1">
                                <span className="material-symbols-outlined text-brand-teal text-base">verified</span>
                                <span className="text-xs font-bold">85% Health</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 p-4 divide-x divide-white/10">
                        <div className="px-2">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Engine</p>
                            <p className="text-sm font-semibold">{vehicle.fuelType === 'hybrid' ? '1.5L Hybrid' : '1.5L Petrol'}</p>
                        </div>
                        <div className="px-2 text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Odometer</p>
                            <p className="text-sm font-semibold">{vehicle.odometer.toLocaleString()} km</p>
                        </div>
                        <div className="px-2 text-right">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Trim</p>
                            <p className="text-sm font-semibold">F Safety</p>
                        </div>
                    </div>
                </div>

                {/* Action Pills */}
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {[
                        { icon: 'history', label: 'Log', active: true, path: '/history' },
                        { icon: 'search', label: 'Find Parts', active: false, path: '/shop' },
                        // Removed Scan Codes per request
                        { icon: 'calendar_month', label: 'Book Service', active: false, path: '/book' } // Replaced My Shop
                    ].map((action, i) => (
                        <button
                            key={i}
                            onClick={() => action.path && navigate(action.path)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 whitespace-nowrap transition-all ${action.active ? 'bg-brand-teal/20 text-brand-teal border-brand-teal/50' : 'bg-brand-dark/50 hover:bg-brand-dark'}`}
                        >
                            <span className="material-symbols-outlined text-lg">{action.icon}</span>
                            <span className="text-sm font-medium">{action.label}</span>
                        </button>
                    ))}
                </div>

                {/* Smart Tips Section */}
                <div>
                    <div className="flex items-center justify-between mb-3 px-1">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-brand-coral">auto_awesome</span>
                            <h3 className="font-bold text-xl">Smart Tips</h3>
                        </div>
                        <span className="text-[10px] font-medium px-2 py-1 rounded bg-white/10 border border-white/10">AI Generated</span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {/* Tip 1 */}
                        <div className="relative overflow-hidden rounded-xl bg-brand-dark border border-brand-teal/30 p-4">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-teal"></div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-lg bg-brand-teal/20 flex items-center justify-center shrink-0 text-brand-teal">
                                    <span className="material-symbols-outlined">oil_barrel</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold mb-1">Oil Change Recommended</h4>
                                    <p className="text-sm text-slate-400 mb-3 leading-relaxed">It's been 5,000km since your last log. 0W-20 Synthetic oil suggested.</p>
                                    <button
                                        onClick={() => navigate('/book')}
                                        className="bg-brand-coral hover:bg-brand-coral/90 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-lg shadow-brand-coral/20 transition-all"
                                    >
                                        Book Mechanic
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Tip 2 */}
                        <div className="rounded-xl bg-brand-dark/50 border border-white/5 p-4 flex gap-4">
                            <div className="w-12 h-12 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0 text-brand-teal">
                                <span className="material-symbols-outlined">tire_repair</span>
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">Check Tire Pressure</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    Cold weather affects PSI. Aim for 32 PSI front / 30 PSI rear for optimal fuel efficiency.
                                </p>
                            </div>
                        </div>

                        {/* Tip 3 */}
                        <div className="rounded-xl bg-brand-dark/50 border border-white/5 p-4 flex gap-4">
                            <div className="w-12 h-12 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0 text-brand-teal">
                                <span className="material-symbols-outlined">car_crash</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold mb-1">Brake Pad Inspection</h4>
                                <p className="text-sm text-slate-400 leading-relaxed mb-2">
                                    Based on your driving patterns, front pads may need checking soon.
                                </p>
                                <button
                                    onClick={() => navigate('/shop')}
                                    className="text-brand-coral text-xs font-bold flex items-center gap-1 hover:underline"
                                >
                                    Find Parts <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Floating AI Input */}
            <div className="fixed bottom-20 left-0 right-0 px-4 z-40 max-w-md mx-auto pointer-events-none">
                <div className="relative pointer-events-auto">
                    {/* Floater Hint */}
                    <div className="absolute -top-10 w-full flex justify-center">
                        <span className="bg-brand-navy/80 backdrop-blur border border-white/10 text-white text-xs px-3 py-1 rounded-full animate-bounce">
                            "What is code P0420?"
                        </span>
                    </div>

                    <div className="bg-brand-dark border border-white/10 rounded-2xl p-2 pl-4 flex items-center gap-3 shadow-2xl shadow-black/50 focus-within:border-brand-teal transition-colors">
                        <div className="w-8 h-8 rounded-full bg-brand-navy flex items-center justify-center border border-white/10">
                            <span className="material-symbols-outlined text-lg text-brand-teal">smart_toy</span>
                        </div>
                        <input
                            type="text"
                            placeholder={`Ask 47 Auto AI about your ${vehicle.model}...`}
                            className="flex-1 bg-transparent border-none text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-0"
                        />
                        <button className="w-10 h-10 rounded-xl bg-brand-coral flex items-center justify-center text-white shadow-lg hover:bg-brand-coral/90 transition-colors">
                            <span className="material-symbols-outlined">send</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Garage;