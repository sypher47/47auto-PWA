import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RateService: React.FC = () => {
    const navigate = useNavigate();
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');

    const handleSubmit = () => {
        // Mock submission
        console.log('Rated:', rating, feedback);
        navigate('/garage'); // Back to home
    };

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="font-bold text-lg">Rate Service</h2>
            </div>

            <main className="max-w-md mx-auto p-6 flex flex-col items-center gap-8 pt-12">

                <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-20 h-20 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal mb-4">
                        <span className="material-symbols-outlined text-4xl">check_circle</span>
                    </div>
                    <h1 className="text-2xl font-bold">Service Completed</h1>
                    <p className="text-slate-400">How was your experience looking after your vehicle?</p>
                </div>

                {/* Star Rating */}
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onClick={() => setRating(star)}
                            className={`p-2 transition-transform hover:scale-110 active:scale-95 ${rating >= star ? 'text-brand-coral' : 'text-slate-600'}`}
                        >
                            <span className="material-symbols-outlined text-4xl fill-current">
                                {rating >= star ? 'star' : 'star'}
                                {/* Using filled star for selected, outline (default font) for unselected if we had outlined font variant, but simplistic here */}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="w-full">
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Feedback</label>
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Tell us what you liked or how we can improve..."
                        className="w-full h-32 bg-brand-dark border border-white/10 rounded-xl p-4 text-white placeholder-slate-600 focus:outline-none focus:border-brand-teal transition-colors resize-none"
                    ></textarea>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={rating === 0}
                    className="w-full bg-brand-teal hover:bg-brand-teal/90 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
                >
                    Submit Review
                </button>

            </main>
        </div>
    );
};

export default RateService;
