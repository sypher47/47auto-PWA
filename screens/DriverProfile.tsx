import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

const DriverProfile: React.FC = () => {
    const { user, logout } = useUser();
    const [activeTab, setActiveTab] = useState<'details' | 'vehicles' | 'settings'>('details');

    if (!user) return null;

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex justify-between items-center">
                <h2 className="font-bold text-lg">My Profile</h2>
                <div className="flex gap-2">
                    <button onClick={logout} className="p-2 rounded-full hover:bg-white/10 text-brand-coral transition-colors">
                        <span className="material-symbols-outlined">logout</span>
                    </button>
                </div>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Profile Card */}
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-brand-dark border-4 border-brand-teal p-1 mb-4 shadow-[0_0_20px_rgba(3,127,139,0.3)]">
                        <div className="w-full h-full rounded-full bg-slate-700 flex items-center justify-center overflow-hidden">
                            <span className="material-symbols-outlined text-4xl text-slate-400">person</span>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold">{user.name || 'Driver'}</h1>
                    <p className="text-slate-400 text-sm">{user.phone}</p>
                    <div className="mt-2 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal text-xs font-bold uppercase tracking-wider">
                        Active Member
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex bg-brand-dark p-1 rounded-xl border border-white/10">
                    {(['details', 'vehicles', 'settings'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition-all ${activeTab === tab
                                    ? 'bg-brand-teal text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4">
                    {activeTab === 'details' && (
                        <div className="bg-brand-dark rounded-xl border border-white/5 p-4 space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-white/5">
                                <span className="text-slate-400">Full Name</span>
                                <span className="font-medium">{user.name}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-white/5">
                                <span className="text-slate-400">Phone Number</span>
                                <span className="font-medium">{user.phone}</span>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <span className="text-slate-400">Member Since</span>
                                <span className="font-medium">Jan 2026</span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'vehicles' && (
                        <div className="space-y-3">
                            {user.profile && 'vehicles' in user.profile && user.profile.vehicles.length > 0 ? (
                                user.profile.vehicles.map((v, i) => (
                                    <div key={i} className="bg-brand-dark rounded-xl border border-white/5 p-4 flex justify-between items-center">
                                        <div>
                                            <h3 className="font-bold">{v.make} {v.model}</h3>
                                            <p className="text-sm text-slate-400">{v.year} • {v.plateNumber || 'No Plate'}</p>
                                        </div>
                                        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                            <span className="material-symbols-outlined text-slate-400">edit</span>
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-slate-500 bg-brand-dark/50 rounded-xl border border-white/5 border-dashed">
                                    <span className="material-symbols-outlined text-4xl mb-2 opacity-50">directions_car</span>
                                    <p>No vehicles added yet</p>
                                </div>
                            )}

                            <button className="w-full bg-brand-dark border border-brand-teal/50 text-brand-teal font-bold py-3 rounded-xl hover:bg-brand-teal/10 transition-colors flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined">add</span>
                                Add Vehicle
                            </button>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="space-y-2">
                            {[
                                { icon: 'notifications', label: 'Notifications' },
                                { icon: 'lock', label: 'Privacy & Security' },
                                { icon: 'language', label: 'Language', value: 'English (US)' },
                                { icon: 'help', label: 'Help & Support' },
                                { icon: 'info', label: 'About', value: 'v1.0.0' },
                            ].map((item, i) => (
                                <button key={i} className="w-full bg-brand-dark hover:bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between group transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-teal/20 group-hover:text-brand-teal transition-colors">
                                            <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                        </div>
                                        <span className="font-medium">{item.label}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {item.value && <span className="text-xs text-slate-500">{item.value}</span>}
                                        <span className="material-symbols-outlined text-slate-500 text-sm">arrow_forward_ios</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default DriverProfile;
