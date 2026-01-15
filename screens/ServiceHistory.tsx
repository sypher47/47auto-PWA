import React from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceHistory: React.FC = () => {
    const navigate = useNavigate();

    const history = [
        { id: 1, date: 'Jan 10, 2026', service: 'Oil Change', shop: 'Speedy Auto', cost: 850, rating: 5 },
        { id: 2, date: 'Dec 15, 2025', service: 'Brake Pad Replacement', shop: 'FixIt Pros', cost: 1200, rating: 4 },
        { id: 3, date: 'Nov 02, 2025', service: 'Tire Rotation', shop: 'City Tires', cost: 200, rating: 5 },
    ];

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="font-bold text-lg">Service History</h2>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-4">
                {history.map(item => (
                    <div key={item.id} className="bg-brand-dark rounded-xl border border-white/5 p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-bold text-white">{item.service}</h3>
                                <p className="text-sm text-slate-400">{item.shop}</p>
                            </div>
                            <span className="text-brand-teal font-bold">K{item.cost}</span>
                        </div>
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
                            <span className="text-xs text-slate-500">{item.date}</span>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`material-symbols-outlined text-[16px] ${i < item.rating ? 'text-yellow-500 fill-current' : 'text-slate-600'}`}>star</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
};

export default ServiceHistory;
