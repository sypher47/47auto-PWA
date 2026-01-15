import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Job } from '../types';

const jobs: Job[] = [
    {
        id: '1',
        car: '2015 Ford Ranger',
        type: 'SUV',
        payout: 200,
        title: 'Brake Pad Replacement',
        desc: 'Complete front and rear set',
        tags: ['Vetted Job'],
        timing: 'Arrive 1 hour early for inspection'
    },
    {
        id: '2',
        car: '2020 Honda Civic',
        type: 'Sedan',
        payout: 150,
        title: 'Oil Change & Filter',
        desc: 'Synthetic blend requested',
        tags: ['Vetted Job'],
        timing: 'Standard timing • ASAP'
    },
    {
        id: '3',
        car: '2012 VW Golf',
        type: 'Hatchback',
        payout: 180,
        title: 'Battery Replacement',
        desc: "Car won't start, requires jump start",
        tags: ['New Customer'],
        timing: 'Urgent • Client stranded',
        isNewCustomer: true,
        isUrgent: true
    }
];

const JobBoard: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useUser();

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <header className="sticky top-0 z-20 bg-brand-navy/95 backdrop-blur border-b border-white/5">
                <div className="flex justify-between items-center p-4">
                    <div className="flex items-center gap-3" onClick={() => navigate('/profile')}>
                        <div className="relative">
                            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-10 h-10 rounded-full border-2 border-brand-coral/50" />
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-brand-navy"></div>
                        </div>
                        <div>
                            <div className="flex items-center gap-1">
                                <span className="bg-white text-brand-navy text-[8px] font-bold px-1 rounded-sm">47</span>
                                <span className="text-[10px] text-slate-400">Good Morning, {user?.name || 'Alex'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => navigate('/earnings')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined text-green-500">account_balance_wallet</span>
                        </button>
                        <button onClick={() => navigate('/my-jobs')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined">history</span>
                        </button>
                    </div>
                </div>

                {/* Filters */}
                {/* ... (filters remain) */}
                <div className="flex gap-3 px-4 pb-4 overflow-x-auto no-scrollbar">
                    <button className="flex items-center gap-2 bg-brand-coral text-white px-4 py-2 rounded-full shadow-lg shadow-brand-coral/20 whitespace-nowrap">
                        <span className="material-symbols-outlined text-lg">work</span>
                        <span className="text-sm font-bold">All Jobs</span>
                    </button>
                    <button className="flex items-center gap-2 bg-brand-dark/50 border border-white/5 text-slate-300 px-4 py-2 rounded-full whitespace-nowrap hover:bg-white/5">
                        <span className="material-symbols-outlined text-lg">attach_money</span>
                        <span className="text-sm font-medium">High Pay</span>
                    </button>
                    <button className="flex items-center gap-2 bg-brand-dark/50 border border-white/5 text-slate-300 px-4 py-2 rounded-full whitespace-nowrap hover:bg-white/5">
                        <span className="material-symbols-outlined text-lg">directions_car</span>
                        <span className="text-sm font-medium">Sedan</span>
                    </button>
                </div>
            </header>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-4">
                {jobs.map(job => (
                    <div key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="bg-brand-dark rounded-2xl p-5 border border-white/5 hover:border-brand-teal/50 transition-colors group cursor-pointer">
                        {/* ... (job content remains, just removed button click logic since text is there) */}
                        <div className="flex justify-between items-start mb-4">
                            {/* ... (rest of job card content) */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-300">
                                    <span className="material-symbols-outlined text-2xl">
                                        {job.id === '3' ? 'electric_bolt' : job.id === '2' ? 'oil_barrel' : 'garage_home'}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">{job.car}</h3>
                                    <div className="flex items-center gap-1 mt-1">
                                        {job.isNewCustomer ? (
                                            <span className="bg-brand-teal/20 text-brand-tealLight text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">New Customer</span>
                                        ) : (
                                            <span className="material-symbols-outlined text-brand-coral text-sm fill-current">verified</span>
                                        )}
                                        <span className="text-xs text-slate-400 font-medium">• {job.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="block text-xl font-bold text-brand-teal">K{job.payout}</span>
                                <span className="text-[10px] font-bold text-slate-500 uppercase">PAYOUT</span>
                            </div>
                        </div>

                        <div className="h-px w-full bg-white/5 mb-4"></div>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-slate-500 text-xl">
                                    {job.isUrgent ? 'battery_alert' : 'build_circle'}
                                </span>
                                <div>
                                    <p className="font-bold text-sm">{job.title}</p>
                                    <p className="text-xs text-slate-400">{job.desc}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className={`material-symbols-outlined text-xl ${job.isUrgent ? 'text-brand-coral' : 'text-brand-teal'}`}>
                                    {job.isUrgent ? 'warning' : 'schedule_send'}
                                </span>
                                <p className={`text-sm font-medium ${job.isUrgent ? 'text-brand-coral' : 'text-brand-tealLight'}`}>
                                    {job.timing}
                                </p>
                            </div>
                        </div>

                        <button className="w-full mt-5 bg-brand-coral/90 hover:bg-brand-coral text-white font-bold py-3 rounded-xl shadow-lg shadow-brand-coral/20 active:scale-[0.98] transition-all">
                            View Details
                        </button>
                    </div>
                ))}

                <div className="h-4"></div>
            </main>
        </div>
    );
};

export default JobBoard;