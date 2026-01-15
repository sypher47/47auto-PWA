import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyJobs: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'completed'>('active');

    // Mock jobs data
    const jobs = [
        { id: '1', title: 'Brake Pad Replacement', car: '2015 Honda Civic', status: 'In Progress', time: 'Started 10m ago' },
        { id: '2', title: 'Oil Change', car: '2018 Toyota Vitz', status: 'Scheduled', time: 'Tomorrow, 10:00 AM' },
        { id: '3', title: 'Diagnostic Scan', car: '2020 Ford Ranger', status: 'Completed', time: 'Yesterday' },
    ];

    const filteredJobs = jobs.filter(job => {
        if (activeTab === 'active') return job.status === 'In Progress';
        if (activeTab === 'upcoming') return job.status === 'Scheduled';
        if (activeTab === 'completed') return job.status === 'Completed';
        return false;
    });

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between">
                <h2 className="font-bold text-lg">My Jobs</h2>
                <span className="material-symbols-outlined">history</span>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Tabs */}
                <div className="flex bg-brand-dark p-1 rounded-xl border border-white/10">
                    {(['active', 'upcoming', 'completed'] as const).map(tab => (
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

                {/* Job List */}
                <div className="flex flex-col gap-4">
                    {filteredJobs.length > 0 ? filteredJobs.map(job => (
                        <div key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="bg-brand-dark rounded-xl border border-white/5 p-4 active:scale-[0.99] transition-transform">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold">{job.title}</h3>
                                    <p className="text-sm text-slate-400">{job.car}</p>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded border ${job.status === 'In Progress' ? 'bg-brand-teal/20 text-brand-teal border-brand-teal/50' :
                                        job.status === 'Scheduled' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                                            'bg-green-500/20 text-green-400 border-green-500/50'
                                    }`}>
                                    {job.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                {job.time}
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-12 text-slate-500">
                            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">assignment_late</span>
                            <p>No jobs found</p>
                        </div>
                    )}
                </div>

                {/* Quick Action */}
                {activeTab === 'active' && (
                    <button onClick={() => navigate('/jobs')} className="mt-4 w-full border border-brand-teal/50 text-brand-teal py-3 rounded-xl font-bold hover:bg-brand-teal/10 transition-colors">
                        Find More Jobs
                    </button>
                )}
            </main>
        </div>
    );
};

export default MyJobs;
