import React from 'react';
import { useUser } from '../context/UserContext';

const MechanicProfile: React.FC = () => {
    const { user, logout } = useUser();

    if (!user) return null;

    // Mock Mechanic Data (in real app, this comes from user profile)
    const mechanic = {
        rating: 4.8,
        jobsCompleted: 142,
        verified: true,
        skills: ['Brake Systems', 'Engine Diagnostics', 'Electrical', 'Suspension'],
        reviews: [
            { id: 1, user: 'Sarah M.', text: 'Very professional and quick!', rating: 5, date: '2 days ago' },
            { id: 2, user: 'John D.', text: 'Good job but arrived a bit late.', rating: 4, date: '1 week ago' },
        ]
    };

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex justify-between items-center">
                <h2 className="font-bold text-lg">My Profile</h2>
                <button onClick={logout} className="p-2 rounded-full hover:bg-white/10 text-brand-coral transition-colors">
                    <span className="material-symbols-outlined">logout</span>
                </button>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Profile Card */}
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden border-4 border-brand-teal shadow-[0_0_20px_rgba(3,127,139,0.3)]">
                            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        {mechanic.verified && (
                            <div className="absolute bottom-0 right-0 bg-brand-teal text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-brand-navy">
                                <span className="material-symbols-outlined text-sm">verified</span>
                            </div>
                        )}
                    </div>

                    <h1 className="text-2xl font-bold mt-3">{user.name || 'Alex Mechanic'}</h1>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <span>{user.phone}</span>
                        <span>•</span>
                        <span className="text-brand-teal font-bold">{mechanic.rating} ★</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-brand-dark p-4 rounded-xl border border-white/10 text-center">
                        <p className="text-3xl font-bold text-white">{mechanic.jobsCompleted}</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Jobs Completed</p>
                    </div>
                    <div className="bg-brand-dark p-4 rounded-xl border border-white/10 text-center">
                        <p className="text-3xl font-bold text-brand-teal">98%</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Completion Rate</p>
                    </div>
                </div>

                {/* Skills */}
                <div className="bg-brand-dark rounded-xl border border-white/5 p-4">
                    <h3 className="font-bold text-lg mb-3">Skills & Certifications</h3>
                    <div className="flex flex-wrap gap-2">
                        {mechanic.skills.map((skill, i) => (
                            <span key={i} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-slate-300">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Recent Reviews */}
                <div className="bg-brand-dark rounded-xl border border-white/5 p-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-lg">Recent Reviews</h3>
                        <button className="text-xs text-brand-teal font-bold hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {mechanic.reviews.map(review => (
                            <div key={review.id} className="border-b border-white/5 last:border-0 pb-3 last:pb-0">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold text-sm">{review.user}</span>
                                    <span className="text-xs text-slate-500">{review.date}</span>
                                </div>
                                <div className="flex gap-1 mb-1">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={`material-symbols-outlined text-[14px] ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-slate-600'}`}>star</span>
                                    ))}
                                </div>
                                <p className="text-sm text-slate-400 italic">"{review.text}"</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Settings Links */}
                <div className="space-y-2">
                    {[
                        { icon: 'account_balance_wallet', label: 'Payment Settings' },
                        { icon: 'notifications', label: 'Notification Preferences' },
                        { icon: 'shield', label: 'Security & Privacy' },
                        { icon: 'help', label: 'Support' },
                    ].map((item, i) => (
                        <button key={i} className="w-full bg-brand-dark/50 hover:bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between group transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-slate-500 group-hover:text-white transition-colors">{item.icon}</span>
                                <span className="font-medium text-slate-300 group-hover:text-white transition-colors">{item.label}</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-600 text-sm">arrow_forward_ios</span>
                        </button>
                    ))}
                </div>

            </main>
        </div>
    );
};

export default MechanicProfile;
