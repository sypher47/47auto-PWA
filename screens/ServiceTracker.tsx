import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceTracker: React.FC = () => {
  const [driverType, setDriverType] = useState<'Yango' | 'Regular'>('Regular');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const navigate = useNavigate();

  // Dynamic values based on driver type
  const serviceInterval = driverType === 'Yango' ? 3000 : 5000;
  const kilometersRemaining = serviceInterval; // For demo, we just assume full interval or calc based on mock. Let's make it static for now as requested "3000km... 5000km"
  const progressPercentage = 0; // Fresh start or calculate mock

  return (
    <div className="min-h-screen bg-brand-navy text-white pb-24">
      {/* Header - Logo far left */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-brand-navy/90 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2 mr-auto"> {/* mr-auto pushes other items right */}
          <div className="flex flex-col items-center leading-none select-none">
            <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
            <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
          </div>
          <h1 className="text-lg font-bold ml-2">Service Tracker</h1>
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined" onClick={() => navigate('/book')}>calendar_month</span>
          <span className="material-symbols-outlined" onClick={() => navigate('/notifications')}>notifications</span>
          <span className="material-symbols-outlined" onClick={() => navigate('/profile')}>person</span>
        </div>
      </header>

      <main className="flex flex-col gap-6 px-4 pt-6 max-w-md mx-auto">
        {/* Driver Type Toggle */}
        <div className="bg-brand-dark/50 p-1 rounded-xl flex border border-white/5">
          <button
            onClick={() => setDriverType('Yango')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex flex-col items-center gap-0.5 ${driverType === 'Yango' ? 'bg-brand-coral/20 text-brand-coral border border-brand-coral/50' : 'text-slate-400 hover:text-white'
              }`}
          >
            <span>Yango/Taxi</span>
            {driverType === 'Yango' && <span className="text-[9px] uppercase tracking-wide opacity-80">Earn Points</span>}
          </button>
          <button
            onClick={() => setDriverType('Regular')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex flex-col items-center gap-0.5 ${driverType === 'Regular' ? 'bg-brand-teal/20 text-brand-teal border border-brand-teal/50' : 'text-slate-400 hover:text-white'
              }`}
          >
            <span>Regular Driver</span>
            {driverType === 'Regular' && <span className="text-[9px] uppercase tracking-wide opacity-80">Premium Care</span>}
          </button>
        </div>

        {/* Incentives / Info Banner */}
        <div className={`p-4 rounded-xl border ${driverType === 'Yango' ? 'bg-gradient-to-r from-brand-coral/10 to-transparent border-brand-coral/20' : 'bg-gradient-to-r from-brand-teal/10 to-transparent border-brand-teal/20'}`}>
          <h3 className={`font-bold text-sm mb-1 ${driverType === 'Yango' ? 'text-brand-coral' : 'text-brand-teal'}`}>
            {driverType === 'Yango' ? 'Maximize Your Earnings' : 'Experience Professional Care'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {driverType === 'Yango'
              ? 'Frequent maintenance (3,000km) keeps you on the road. Earn 2x points on every service for future discounts!'
              : 'Enjoy peace of mind with our 5,000km comprehensive checkups. Great prices, ultimate convenience, and verified mechanics.'}
          </p>
        </div>

        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-2xl bg-brand-dark border border-white/5 shadow-xl">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-navy/50 to-transparent"></div>

          <div className="relative z-10 p-6 pt-8 pb-2">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full shadow-[0_0_8px] ${driverType === 'Yango' ? 'bg-brand-coral shadow-brand-coral' : 'bg-brand-teal shadow-brand-teal'}`}></div>
              <span className={`text-xs font-bold tracking-wider uppercase ${driverType === 'Yango' ? 'text-brand-coral' : 'text-brand-teal'}`}>
                {driverType === 'Yango' ? 'Heavy Duty Cycle' : 'Standard Cycle'}
              </span>
            </div>
            <h2 className="text-5xl font-black tracking-tight mb-1">{serviceInterval.toLocaleString()} km</h2>
            <p className="text-slate-300 font-medium">Until next service</p>
          </div>

          <div className="relative z-10 bg-brand-navy/80 backdrop-blur-sm p-6 border-t border-white/5">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-slate-300">Service Interval</span>
              <span className={driverType === 'Yango' ? 'text-brand-coral' : 'text-brand-teal'}>0% Used</span>
            </div>
            <div className="h-3 w-full bg-slate-700/50 rounded-full overflow-hidden mb-3">
              <div className={`h-full w-[0%] rounded-full shadow-[0_0_12px] bg-gradient-to-r ${driverType === 'Yango' ? 'from-brand-coral to-orange-500 shadow-brand-coral/50' : 'from-brand-teal to-brand-coral shadow-brand-teal/50'}`}></div>
            </div>
            <div className="flex justify-between text-xs font-medium text-slate-400">
              <span className="bg-white/5 px-2 py-1 rounded">Last: 118,000 km</span>
              <span className="bg-white/5 px-2 py-1 rounded">Due: {(118000 + serviceInterval).toLocaleString()} km</span>
            </div>
          </div>
        </div>

        {/* Update Odometer */}
        <div className="bg-brand-dark/40 border border-white/5 rounded-2xl p-5">
          <label className="block text-sm font-bold mb-3">Update Odometer</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                defaultValue="118,000"
                className="w-full bg-white/5 border border-white/10 rounded-lg h-12 px-4 text-xl font-bold focus:outline-none focus:border-brand-teal transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">km</span>
            </div>
            <button className="bg-brand-teal hover:bg-brand-teal/90 text-white font-bold px-6 rounded-lg h-12 shadow-lg shadow-brand-teal/20 active:scale-95 transition-all">
              Save
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Preferences</h3>

          <div className="bg-brand-dark/40 border border-white/5 rounded-2xl overflow-hidden">
            {/* Toggle Item */}
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                  <span className="material-symbols-outlined">notifications_active</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Service Reminder</p>
                  <p className="text-xs text-slate-400">Alert 500km before due</p>
                </div>
              </div>
              <button
                onClick={() => setReminderEnabled(!reminderEnabled)}
                className={`w-12 h-6 rounded-full relative transition-colors ${reminderEnabled ? 'bg-brand-coral' : 'bg-slate-600'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${reminderEnabled ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

            {/* Recent Activity Header within card for visual grouping */}
            <div className="bg-white/5 p-3 px-4 flex justify-between items-center">
              <span className="text-sm font-bold">Recent Activity</span>
              <button className="text-xs font-bold text-brand-teal">View All</button>
            </div>

            {/* Activity Item with Rating Prompt */}
            <div className="flex flex-col border-b border-white/5">
              <div className="flex items-center gap-3 p-4 hover:bg-white/5 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">Routine Maintenance</p>
                  <p className="text-xs text-slate-400">Oil change, Filter replacement</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">118k km</p>
                  <p className="text-xs text-slate-400">Oct 12</p>
                </div>
              </div>
              {/* Embedded Rate Action */}
              <div className="px-4 pb-3 flex justify-end">
                <button onClick={() => navigate('/rate')} className="text-xs font-bold text-brand-coral flex items-center gap-1 hover:underline">
                  <span className="material-symbols-outlined text-sm">star</span>
                  Rate Service
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ServiceTracker;