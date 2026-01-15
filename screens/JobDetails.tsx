import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Job } from '../types';

const JobDetails: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [actionStatus, setActionStatus] = useState<'pending' | 'accepted' | 'declined'>('pending');

    // Mock job details
    const job: Job = {
        id: id || '1',
        car: '2015 Honda Civic',
        type: 'Sedan',
        payout: 450,
        title: 'Brake Pad Replacement',
        desc: 'Customer specifically requested ceramic pads. Front wheels only.',
        tags: ['Brakes', 'Honda', 'Standard'],
        timing: 'ASAP',
        location: 'Lusaka, Roma', // General location
        vin: 'JN1..........4532',
        serviceRequirements: ['Replace front brake pads', 'Check rotors', 'Bleed brakes if needed'],
        partsList: ['Ceramic Brake Pads (Front)', 'Brake Cleaner'],
        notes: 'Car is parked at the office. Keys are at the front desk.',
    };

    const handleAccept = () => {
        setActionStatus('accepted');
        // In real app, call API to accept job
        setTimeout(() => navigate('/my-jobs'), 1000);
    };

    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-navy/95 backdrop-blur-md border-b border-white/5 p-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="font-bold text-lg">Job Details</h2>
            </div>

            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* Job Header Card */}
                <div className="bg-brand-dark rounded-2xl border border-white/10 overflow-hidden">
                    <div className="h-32 bg-slate-800 relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                            <h1 className="text-2xl font-bold">{job.car}</h1>
                            <p className="text-slate-400 text-sm">{job.vin}</p>
                        </div>
                    </div>
                    <div className="p-4 flex justify-between items-center bg-brand-dark border-t border-white/5">
                        <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Payout</p>
                            <p className="text-2xl font-bold text-brand-teal">K{job.payout}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Timing</p>
                            <p className="text-sm font-bold text-brand-coral">{job.timing}</p>
                        </div>
                    </div>
                </div>

                {/* Service Info */}
                <div className="bg-brand-dark rounded-xl border border-white/5 p-4">
                    <h3 className="font-bold text-lg mb-2">{job.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">{job.desc}</p>

                    <div className="space-y-3">
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase mb-2">Service Requirements</p>
                            <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                                {job.serviceRequirements?.map((req, i) => (
                                    <li key={i}>{req}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase mb-2">Parts Required</p>
                            <div className="flex flex-wrap gap-2">
                                {job.partsList?.map((part, i) => (
                                    <span key={i} className="bg-brand-navy border border-white/10 px-2 py-1 rounded text-xs text-slate-300">
                                        {part}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location (No PII) */}
                <div className="bg-brand-dark rounded-xl border border-white/5 p-4">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg">Location</h3>
                        <span className="text-xs text-slate-400">{job.location}</span>
                    </div>

                    {/* Placeholder Map */}
                    <div className="h-40 rounded-xl bg-slate-800 flex items-center justify-center border border-white/5 relative overflow-hidden group">
                        <span className="material-symbols-outlined text-4xl text-slate-600">map</span>
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-xs font-bold">Map Preview</p>
                        </div>
                    </div>
                    <div className="mt-3 flex gap-2 items-start p-3 bg-brand-teal/10 rounded-lg border border-brand-teal/20">
                        <span className="material-symbols-outlined text-brand-teal text-xl shrink-0">info</span>
                        <p className="text-xs text-brand-teal">
                            Specific address and customer contact details will be revealed upon accepting the job.
                        </p>
                    </div>
                </div>

                {/* Actions */}
                {actionStatus === 'pending' ? (
                    <div className="flex gap-3 mt-2">
                        <button
                            onClick={handleAccept}
                            className="flex-1 bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
                        >
                            Accept Job
                        </button>
                        <button
                            className="flex-1 bg-brand-dark border border-white/10 hover:bg-white/5 text-slate-400 font-bold py-4 rounded-xl transition-all"
                        >
                            Decline
                        </button>
                    </div>
                ) : (
                    <div className="text-center py-4 bg-green-500/20 text-green-400 rounded-xl border border-green-500/50 font-bold">
                        Job Accepted! Redirecting...
                    </div>
                )}

            </main>
        </div>
    );
};

export default JobDetails;
