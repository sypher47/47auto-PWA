import React from 'react';
import { useNavigate } from 'react-router-dom';

const Earnings: React.FC = () => {
    const navigate = useNavigate();

    // Mock earnings data
    const earnings = {
        total: 4500,
        thisWeek: 1200,
        pending: 350,
        payouts: [
            { id: 1, date: 'Jan 12, 2026', amount: 800, status: 'Paid' },
            { id: 2, date: 'Jan 05, 2026', amount: 1100, status: 'Paid' },
            { id: 3, date: 'Dec 28, 2025', amount: 950, status: 'Paid' },
        ]
    };

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h2 className="font-bold text-lg">Earnings</h2>
                </div>
                <button className="text-brand-teal text-sm font-bold">Payout Settings</button>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Total Balance Card */}
                <div className="bg-gradient-to-br from-brand-teal to-brand-dark rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <span className="material-symbols-outlined text-8xl text-white">account_balance_wallet</span>
                    </div>
                    <p className="text-brand-tealLight font-bold uppercase text-xs mb-1">Total Balance</p>
                    <h1 className="text-4xl font-black text-white mb-6">K{earnings.total.toLocaleString()}</h1>

                    <div className="flex gap-4">
                        <div>
                            <p className="text-brand-tealLight/80 text-[10px] font-bold uppercase">This Week</p>
                            <p className="font-bold text-white">+ K{earnings.thisWeek}</p>
                        </div>
                        <div className="w-px bg-white/20"></div>
                        <div>
                            <p className="text-brand-tealLight/80 text-[10px] font-bold uppercase">Pending</p>
                            <p className="font-bold text-white">K{earnings.pending}</p>
                        </div>
                    </div>
                </div>

                {/* Withdraw Action */}
                <button className="w-full bg-brand-coral hover:bg-brand-coral/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-coral/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">payments</span>
                    Withdraw Funds
                </button>

                {/* Recent Payouts */}
                <div>
                    <h3 className="font-bold text-lg mb-3">Recent Payouts</h3>
                    <div className="bg-brand-dark rounded-xl border border-white/5 overflow-hidden">
                        {earnings.payouts.map((payout, i) => (
                            <div key={payout.id} className={`p-4 flex justify-between items-center ${i !== earnings.payouts.length - 1 ? 'border-b border-white/5' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                        <span className="material-symbols-outlined">arrow_downward</span>
                                    </div>
                                    <div>
                                        <p className="font-bold">Weekly Payout</p>
                                        <p className="text-xs text-slate-500">{payout.date}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-white">K{payout.amount}</p>
                                    <p className="text-[10px] font-bold text-green-500 uppercase">{payout.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly Chart Placeholder */}
                <div className="bg-brand-dark rounded-xl border border-white/5 p-4">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg">Weekly Analytics</h3>
                        <select className="bg-brand-navy border border-white/10 text-xs text-white rounded px-2 py-1 focus:outline-none">
                            <option>Last 7 Days</option>
                            <option>This Month</option>
                        </select>
                    </div>
                    <div className="h-40 flex items-end justify-between px-2 gap-2">
                        {[40, 70, 30, 85, 50, 90, 60].map((h, i) => (
                            <div key={i} className="w-full bg-brand-teal/20 rounded-t-sm relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-brand-teal transition-all group-hover:bg-brand-tealLight"
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-slate-500 uppercase font-bold px-1">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Earnings;
