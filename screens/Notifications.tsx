import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifications: React.FC = () => {
    const navigate = useNavigate();

    const notifications = [
        { id: 1, title: 'Job Accepted', desc: 'You have accepted the request for 2015 Ford Ranger.', time: '2 mins ago', read: false },
        { id: 2, title: 'Payment Received', desc: 'Payout of K800 has been processed to your wallet.', time: '1 hour ago', read: false },
        { id: 3, title: 'New Message', desc: 'Customer asking about arrival time.', time: '3 hours ago', read: true },
        { id: 4, title: 'System Update', desc: 'Service fee structure has been updated.', time: 'Yesterday', read: true },
    ];

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h2 className="font-bold text-lg">Notifications</h2>
                </div>
                <button className="text-brand-teal text-xs font-bold">Mark all read</button>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-4">
                {notifications.length > 0 ? notifications.map(notif => (
                    <div key={notif.id} className={`p-4 rounded-xl border flex gap-4 transition-colors ${notif.read ? 'bg-brand-dark/50 border-white/5' : 'bg-brand-dark border-brand-teal/30'}`}>
                        <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${notif.read ? 'bg-transparent' : 'bg-brand-teal'}`}></div>
                        <div className="flex-1">
                            <h4 className={`font-bold text-sm mb-1 ${notif.read ? 'text-slate-300' : 'text-white'}`}>{notif.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed mb-2">{notif.desc}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">{notif.time}</p>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-12 text-slate-500">
                        <span className="material-symbols-outlined text-4xl mb-2 opacity-50">notifications_off</span>
                        <p>No new notifications</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Notifications;
