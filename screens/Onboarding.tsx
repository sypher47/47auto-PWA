import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { User, UserRole } from '../types';

interface OnboardingProps {
    onComplete: () => void;
}

type Step =
    | 'login'
    | 'role'
    | 'user_car'
    | 'user_driving'
    | 'user_reminders'
    | 'user_location'
    | 'mech_profile'
    | 'mech_skills'
    | 'mech_vetting'
    | 'mech_payout';

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const { login } = useUser();
    const [step, setStep] = useState<Step>('login');
    const [role, setRole] = useState<UserRole>('driver');
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleFinishOnboarding = () => {
        console.log('Onboarding: handleFinishOnboarding called. Role:', role);
        // Create a mock user object based on the flow
        // In a real app, this would come from the backend or be built up progressively
        const newUser: User = {
            role: role,
            name: 'User', // Placeholder
            phone: phoneNumber || '+15550000000',
            profile: role === 'driver'
                ? { vehicles: [] } // Initialize empty driver profile
                : { // Initialize mechanic profile
                    nrcId: '',
                    skills: [],
                    vehicleClasses: [],
                    rating: 5.0,
                    completedJobs: 0,
                    isVerified: false,
                    isOnline: true
                }
        };
        console.log('Onboarding: Created new user object:', newUser);

        login(newUser);
        onComplete();
    };


    // --- SUB-COMPONENTS FOR EACH SCREEN ---

    const StepLogin = () => (
        <div className="flex flex-col h-full min-h-screen px-6 pt-6 relative" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex justify-between items-center mb-12">
                <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-white">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
                <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-white">help</span>
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
                <div className="w-20 h-20 rounded-2xl bg-brand-navy shadow-[0_0_40px_rgba(3,127,139,0.2)] border border-white/10 flex items-center justify-center mx-auto mb-8">
                    <span className="material-symbols-outlined text-brand-teal text-4xl">lock_person</span>
                </div>

                <h1 className="text-3xl font-bold text-white text-center mb-2">Welcome Back</h1>
                <p className="text-slate-400 text-center text-sm mb-10 px-4">Enter your mobile number to sign in or create a new account.</p>

                <div className="bg-brand-dark border border-white/10 rounded-xl p-6 mb-8">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Mobile Number</label>
                    <div className="flex gap-3">
                        <div className="w-24 bg-brand-navy border border-white/10 rounded-lg flex items-center justify-center gap-1 text-white font-bold">
                            <span className="text-lg">🇺🇸</span> +1 <span className="material-symbols-outlined text-sm text-slate-400">expand_more</span>
                        </div>
                        <input
                            type="tel"
                            placeholder="(555) 000-0000"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="flex-1 bg-brand-navy border border-white/10 rounded-lg px-4 h-12 text-white placeholder:text-slate-500 font-medium focus:outline-none focus:border-brand-teal transition-colors"
                        />
                    </div>
                    <button
                        onClick={() => setStep('role')}
                        className="w-full mt-6 bg-brand-coral hover:bg-brand-coral/90 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-coral/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                        Send OTP <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>

                <div className="flex items-center gap-4 mb-8">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Or connect with</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                </div>

                <div className="flex gap-4">
                    <button className="flex-1 bg-brand-navy border border-white/10 hover:bg-white/5 rounded-xl py-3 flex items-center justify-center gap-2 transition-colors">
                        <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center">
                            <span className="text-brand-navy font-bold text-xs">G</span>
                        </div>
                        <span className="text-sm font-bold text-white">Google</span>
                    </button>
                    <button className="flex-1 bg-brand-navy border border-white/10 hover:bg-white/5 rounded-xl py-3 flex items-center justify-center gap-2 transition-colors">
                        <span className="material-symbols-outlined text-white">apple</span>
                        <span className="text-sm font-bold text-white">Apple</span>
                    </button>
                </div>
            </div>

            <p className="text-center text-[10px] text-slate-500 mt-auto pt-6">
                By creating an account, you agree to 47 Auto's <span className="text-brand-teal">Terms of Service</span> and <span className="text-brand-teal">Privacy Policy</span>.
            </p>
        </div>
    );

    const StepRole = () => (
        <div className="flex flex-col h-full min-h-screen px-6 pt-6 bg-brand-navy" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex flex-col items-center mb-8 pt-4">
                <div className="flex flex-col items-center leading-none mb-6">
                    <span className="text-4xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[10px] font-bold px-1.5 py-[2px] rounded-[2px] tracking-widest">AUTO</span>
                </div>
                <div className="flex gap-2 mb-6">
                    <div className="w-12 h-1.5 rounded-full bg-brand-teal"></div>
                    <div className="w-12 h-1.5 rounded-full bg-white/20"></div>
                    <div className="w-12 h-1.5 rounded-full bg-white/20"></div>
                    <div className="w-12 h-1.5 rounded-full bg-white/20"></div>
                </div>
                <h2 className="text-2xl font-bold text-white text-center">Choose your path</h2>
                <p className="text-slate-400 text-sm mt-2 text-center">Select your role to customize your experience</p>
            </div>

            <div className="flex-1 max-w-sm mx-auto w-full flex flex-col gap-4">
                {/* User Role Card */}
                <button
                    onClick={() => setRole('driver')}
                    className={`bg-brand-dark p-6 rounded-2xl border-2 text-left transition-all relative group overflow-hidden ${role === 'driver' ? 'border-brand-teal shadow-lg shadow-brand-teal/10' : 'border-white/10 hover:border-white/30'}`}
                >
                    <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-brand-teal/20 flex items-center justify-center text-brand-teal mb-4 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">directions_car</span>
                        </div>
                        {role === 'driver' ? (
                            <span className="material-symbols-outlined text-brand-teal text-2xl">radio_button_checked</span>
                        ) : (
                            <span className="material-symbols-outlined text-slate-600 text-2xl">radio_button_unchecked</span>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Book a service / Shop parts</h3>
                    <p className="text-sm text-slate-400">For vehicle owners</p>
                </button>

                {/* Mechanic Role Card */}
                <button
                    onClick={() => setRole('mechanic')}
                    className={`bg-brand-dark p-6 rounded-2xl border-2 text-left transition-all relative group overflow-hidden ${role === 'mechanic' ? 'border-brand-teal shadow-lg shadow-brand-teal/10' : 'border-white/10 hover:border-white/30'}`}
                >
                    <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-slate-300 mb-4 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">build</span>
                        </div>
                        {role === 'mechanic' ? (
                            <span className="material-symbols-outlined text-brand-teal text-2xl">radio_button_checked</span>
                        ) : (
                            <span className="material-symbols-outlined text-slate-600 text-2xl">radio_button_unchecked</span>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Earn as a mechanic</h3>
                    <p className="text-sm text-slate-400">For service providers</p>
                </button>
            </div>

            <button
                onClick={() => setStep(role === 'driver' ? 'user_car' : 'mech_profile')}
                className="max-w-sm mx-auto w-full bg-brand-coral hover:bg-brand-coral/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-coral/20 flex items-center justify-center gap-2 mt-8 active:scale-[0.98] transition-all"
            >
                Get Started <span className="material-symbols-outlined">arrow_forward</span>
            </button>
        </div>
    );

    const StepUserCar = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('role')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-8 px-4">
                <div className="w-6 h-6 rounded-full bg-brand-teal flex items-center justify-center text-white text-[10px] font-bold shadow-lg shadow-brand-teal/40">
                    <span className="material-symbols-outlined text-sm">check</span>
                </div>
                <div className="h-0.5 flex-1 bg-brand-teal"></div>
                <div className="w-6 h-6 rounded-full bg-brand-navy border-2 border-brand-teal text-brand-teal flex items-center justify-center text-xs font-bold">2</div>
                <div className="h-0.5 flex-1 bg-white/10"></div>
                <div className="w-6 h-6 rounded-full bg-brand-navy border-2 border-white/10 text-slate-500 flex items-center justify-center text-xs font-bold">3</div>
            </div>

            <div className="text-center mb-2">
                <span className="text-[10px] font-bold text-brand-teal uppercase tracking-widest">Account</span>
                <span className="mx-2 text-slate-600">•</span>
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Vehicle</span>
                <span className="mx-2 text-slate-600">•</span>
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Done</span>
            </div>

            <h1 className="text-xl font-bold text-white text-center mb-6">Add Your Car</h1>

            <div className="bg-brand-dark border border-white/5 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Vehicle Information</div>

                <div>
                    <label className="text-xs text-slate-400 font-bold ml-1 mb-1 block">Make</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-slate-500">search</span>
                        <input type="text" placeholder="Search make (e.g. Toyota)" className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:border-brand-teal focus:outline-none placeholder:text-slate-600 transition-colors" />
                    </div>
                </div>

                <div>
                    <label className="text-xs text-slate-400 font-bold ml-1 mb-1 block">Model</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-slate-500">search</span>
                        <input type="text" placeholder="Search model (e.g. Camry)" className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:border-brand-teal focus:outline-none placeholder:text-slate-600 transition-colors" />
                    </div>
                </div>

                <div>
                    <label className="text-xs text-slate-400 font-bold ml-1 mb-1 block">Year</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-slate-500">calendar_today</span>
                        <input type="text" placeholder="Select Year" className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:border-brand-teal focus:outline-none placeholder:text-slate-600 transition-colors" />
                    </div>
                </div>
            </div>

            <div className="mt-6 bg-brand-dark/50 border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Optional Details</div>

                <div>
                    <label className="text-xs text-slate-400 font-bold ml-1 mb-2 block">Fuel Type</label>
                    <div className="flex gap-2">
                        {['Petrol', 'Diesel', 'EV'].map(fuel => (
                            <button key={fuel} className="flex-1 py-2 bg-brand-navy border border-white/10 rounded-lg text-sm text-slate-300 font-medium hover:border-brand-teal hover:text-brand-teal transition-colors">
                                {fuel}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="text-xs text-slate-400 font-bold ml-1 mb-1 block">Plate Number</label>
                    <div className="flex items-center bg-brand-navy border border-white/10 rounded-xl overflow-hidden">
                        <div className="bg-white/10 px-3 py-3 text-[10px] font-bold text-slate-400 border-r border-white/10">ABC</div>
                        <input type="text" placeholder="1234" className="flex-1 bg-transparent border-none py-3 px-4 text-white text-sm focus:ring-0 placeholder:text-slate-600" />
                    </div>
                </div>
            </div>

            <button
                onClick={() => setStep('user_driving')}
                className="mt-auto w-full bg-brand-teal hover:bg-brand-tealLight text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-teal/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
                Continue <span className="material-symbols-outlined">arrow_forward</span>
            </button>
        </div>
    );

    const StepUserDriving = () => {
        const [driveType, setDriveType] = useState('regular');
        return (
            <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={() => setStep('user_car')} className="text-white">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div className="flex flex-col items-center leading-none mx-auto pr-6">
                        <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                        <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-white mb-2">Driving Profile</h1>
                <p className="text-slate-400 text-sm mb-8">Select your driving profile to calibrate the service tracker intervals.</p>

                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => setDriveType('ride_hailing')}
                        className={`p-5 rounded-2xl border-2 text-left relative transition-all ${driveType === 'ride_hailing' ? 'bg-brand-dark border-brand-coral' : 'bg-brand-dark/50 border-transparent hover:bg-brand-dark'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${driveType === 'ride_hailing' ? 'bg-brand-coral text-white' : 'bg-brand-navy text-slate-400'}`}>
                                <span className="material-symbols-outlined text-2xl">local_taxi</span>
                            </div>
                            {driveType === 'ride_hailing' ? (
                                <span className="material-symbols-outlined text-brand-coral text-2xl">radio_button_checked</span>
                            ) : (
                                <span className="material-symbols-outlined text-slate-600 text-2xl">radio_button_unchecked</span>
                            )}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">Ride-hailing</h3>
                        <p className="text-sm text-slate-400 mb-4">Yango, Bolt, Taxi</p>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-coral/10 rounded-lg border border-brand-coral/20">
                            <span className="material-symbols-outlined text-brand-coral text-sm">build_circle</span>
                            <span className="text-[10px] font-bold text-brand-coral uppercase">Service every 3000 km</span>
                        </div>
                    </button>

                    <button
                        onClick={() => setDriveType('regular')}
                        className={`p-5 rounded-2xl border-2 text-left relative transition-all ${driveType === 'regular' ? 'bg-brand-dark border-brand-teal' : 'bg-brand-dark/50 border-transparent hover:bg-brand-dark'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${driveType === 'regular' ? 'bg-brand-teal text-white' : 'bg-brand-navy text-slate-400'}`}>
                                <span className="material-symbols-outlined text-2xl">directions_car</span>
                            </div>
                            {driveType === 'regular' ? (
                                <span className="material-symbols-outlined text-brand-teal text-2xl">check_circle</span>
                            ) : (
                                <span className="material-symbols-outlined text-slate-600 text-2xl">radio_button_unchecked</span>
                            )}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">Regular Driving</h3>
                        <p className="text-sm text-slate-400 mb-4">Personal use, commuting</p>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-teal/10 rounded-lg border border-brand-teal/20">
                            <span className="material-symbols-outlined text-brand-teal text-sm">build_circle</span>
                            <span className="text-[10px] font-bold text-brand-teal uppercase">Service every 5000 km</span>
                        </div>
                    </button>
                </div>

                <button
                    onClick={() => setStep('user_reminders')}
                    className="mt-auto w-full bg-brand-navy border border-white/20 hover:bg-brand-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    Continue
                </button>
            </div>
        );
    };

    const StepUserReminders = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6 relative overflow-hidden" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            {/* Background Rings */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-[500px] h-[500px] rounded-full border border-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="w-[400px] h-[400px] rounded-full border border-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="w-[300px] h-[300px] rounded-full border border-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="flex items-center gap-4 mb-6 relative z-10">
                <button onClick={() => setStep('user_driving')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative z-10">
                <div className="w-24 h-24 bg-brand-teal/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <span className="material-symbols-outlined text-brand-teal text-5xl">notifications_active</span>
                </div>
                <h1 className="text-3xl font-bold text-white text-center mb-4">Service Reminders</h1>
                <p className="text-slate-300 text-center leading-relaxed mb-12 max-w-xs">
                    Timely maintenance is key to your car's health. Enable notifications to get alerts when service is due, helping you avoid costly repairs and maintain resale value.
                </p>

                <div className="w-full bg-brand-dark border border-white/10 rounded-2xl p-5 flex items-center justify-between mb-8">
                    <div>
                        <h3 className="font-bold text-white text-sm">Remind me when service is due</h3>
                        <p className="text-xs text-slate-500 mt-1">Approx. 500km before interval</p>
                    </div>
                    <div className="w-12 h-7 bg-brand-coral rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm"></div>
                    </div>
                </div>
            </div>

            <div className="relative z-10">
                <button
                    onClick={() => setStep('user_location')}
                    className="w-full bg-brand-coral hover:bg-brand-coral/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-coral/30 active:scale-[0.98] transition-all mb-4"
                >
                    Enable Notifications
                </button>
                <button
                    onClick={() => setStep('user_location')}
                    className="w-full text-slate-500 font-bold text-sm py-2 hover:text-white transition-colors"
                >
                    Maybe later
                </button>
            </div>
        </div>
    );

    const StepUserLocation = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy relative" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            {/* Map Background Placeholder */}
            <div className="absolute inset-0 z-0 bg-slate-800">
                <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                    alt="Map"
                />
                {/* Map Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center gap-4 p-4 bg-brand-navy/80 backdrop-blur-md border-b border-white/5">
                <button onClick={() => setStep('user_reminders')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
                <div className="font-bold text-white text-sm">Location & Service</div>
                <button className="text-white">
                    <span className="material-symbols-outlined">help</span>
                </button>
            </div>

            {/* Toggle */}
            <div className="relative z-10 px-4 mt-4">
                <div className="bg-brand-dark/90 backdrop-blur border border-white/10 rounded-xl p-1 flex">
                    <button className="flex-1 bg-brand-teal text-white py-2 rounded-lg text-sm font-bold shadow-md flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">directions_car</span>
                        Come to me
                    </button>
                    <button className="flex-1 text-slate-400 hover:text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors">
                        <span className="material-symbols-outlined text-lg">store</span>
                        I'll come to site
                    </button>
                </div>
            </div>

            {/* Map Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-coral/20 animate-ping absolute"></div>
                <div className="relative z-10 text-brand-coral">
                    <span className="material-symbols-outlined text-5xl drop-shadow-2xl">location_on</span>
                </div>
                <div className="bg-white text-brand-navy text-[10px] font-bold px-2 py-1 rounded shadow-xl -mt-1 relative z-20">
                    Set Location
                </div>
            </div>

            {/* Map Controls */}
            <div className="absolute right-4 top-40 flex flex-col gap-2 z-10">
                <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-700">
                    <span className="material-symbols-outlined">my_location</span>
                </button>
                <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-700">
                    <span className="material-symbols-outlined">layers</span>
                </button>
            </div>

            {/* Bottom Sheet */}
            <div className="mt-auto relative z-10 bg-brand-navy border-t border-white/10 rounded-t-3xl px-6 pt-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
                <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6"></div>

                <div className="bg-brand-dark border border-white/10 rounded-xl p-4 mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                            <span className="material-symbols-outlined">home</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-sm">1245 Mechanic Ave</h3>
                            <p className="text-xs text-slate-400">Auto District, NY 10012</p>
                        </div>
                    </div>
                    <button className="text-brand-teal text-xs font-bold">Edit</button>
                </div>

                <div className="mb-4">
                    <h4 className="font-bold text-white text-xs mb-2">Notes for Technician</h4>
                    <textarea
                        placeholder="Gate code, parking instructions..."
                        className="w-full bg-brand-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-brand-teal h-24 resize-none"
                    ></textarea>
                </div>

                <button
                    onClick={handleFinishOnboarding}
                    className="w-full bg-brand-coral hover:bg-brand-coral/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-coral/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    <span className="material-symbols-outlined">check_circle</span>
                    Save Address
                </button>
            </div>
        </div>
    );

    const StepMechProfile = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('role')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <h1 className="text-2xl font-bold text-white text-center mb-2">Mechanic Profile</h1>
            <p className="text-slate-400 text-center text-sm mb-8">Please provide your basic details to get verified.</p>

            <div className="flex flex-col items-center mb-8 relative">
                <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 mb-2">
                    <span className="material-symbols-outlined text-6xl">person</span>
                </div>
                <button className="absolute bottom-2 right-[calc(50%-40px)] w-10 h-10 bg-brand-coral rounded-full flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-lg">photo_camera</span>
                </button>
                <span className="text-xs font-bold text-brand-teal uppercase tracking-wider mt-2">Upload Photo</span>
            </div>

            <div className="flex flex-col gap-4">
                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Full Name</label>
                    <div className="flex items-center bg-brand-dark border border-white/10 rounded-xl overflow-hidden">
                        <div className="pl-4 text-slate-500">
                            <span className="material-symbols-outlined">badge</span>
                        </div>
                        <input type="text" placeholder="e.g. John Banda" className="flex-1 bg-transparent border-none py-4 px-4 text-white text-sm focus:ring-0 placeholder:text-slate-600" />
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">NRC / ID Number</label>
                    <div className="flex items-center bg-brand-dark border border-white/10 rounded-xl overflow-hidden">
                        <div className="pl-4 text-slate-500">
                            <span className="material-symbols-outlined">id_card</span>
                        </div>
                        <input type="text" placeholder="e.g. 123456/11/1" className="flex-1 bg-transparent border-none py-4 px-4 text-white text-sm focus:ring-0 placeholder:text-slate-600" />
                    </div>
                </div>
            </div>

            <button
                onClick={() => setStep('mech_skills')}
                className="mt-auto w-full bg-brand-teal hover:bg-brand-tealLight text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-teal/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
                Continue <span className="material-symbols-outlined">arrow_forward</span>
            </button>
        </div>
    );

    const StepMechSkills = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setStep('mech_profile')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <h1 className="text-2xl font-bold text-white mb-6">Skills & Experience</h1>

            {/* Estimate Card */}
            <div className="bg-gradient-to-br from-brand-teal to-brand-navy border border-white/10 rounded-2xl p-6 mb-8 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 text-white/5">
                    <span className="material-symbols-outlined text-9xl -mb-4 -mr-4">payments</span>
                </div>
                <div className="relative z-10 flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-2xl">payments</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-lg">Estimated Payout</h3>
                        <div className="flex flex-col mt-1">
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-black text-brand-tealLight">K150</span>
                                <span className="text-xs text-slate-300">(Sedan)</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-black text-brand-tealLight">K200</span>
                                <span className="text-xs text-slate-300">(SUV)</span>
                            </div>
                        </div>
                        <p className="text-[10px] text-white/60 uppercase tracking-widest mt-2">Per Completed Job</p>
                    </div>
                </div>
            </div>

            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Vehicle Class</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
                <button className="bg-brand-dark border-2 border-brand-teal rounded-xl p-6 flex flex-col items-center justify-center gap-2 relative">
                    <div className="absolute top-2 right-2 text-brand-teal">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                    </div>
                    <span className="material-symbols-outlined text-3xl text-brand-teal">directions_car</span>
                    <span className="font-bold text-white">Sedan</span>
                </button>
                <button className="bg-brand-dark/50 border-2 border-transparent hover:bg-brand-dark rounded-xl p-6 flex flex-col items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-3xl text-slate-500">airport_shuttle</span>
                    <span className="font-bold text-slate-400">SUV</span>
                </button>
            </div>

            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Service Capabilities</h3>
            <div className="flex flex-wrap gap-2 mb-8">
                {['Oil Change', 'Brakes', 'Battery', 'Tires & Wheels', 'A/C Service', 'Diagnostics', 'Engine Tune-up'].map((skill, i) => (
                    <button
                        key={skill}
                        className={`flex items-center gap-2 px-4 py-3 rounded-full text-sm font-bold border transition-colors ${i < 3 ? 'bg-brand-teal text-white border-brand-teal' : 'bg-brand-dark/50 text-slate-300 border-white/10 hover:border-white/30'}`}
                    >
                        <span className="material-symbols-outlined text-sm">
                            {skill.includes('Oil') ? 'oil_barrel' : skill.includes('Brakes') ? 'disc_full' : skill.includes('Battery') ? 'battery_charging_full' : 'build'}
                        </span>
                        {skill}
                    </button>
                ))}
            </div>

            <button
                onClick={() => setStep('mech_vetting')}
                className="mt-auto w-full bg-brand-navy border border-white/20 hover:bg-brand-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
                Continue <span className="material-symbols-outlined">arrow_forward</span>
            </button>
        </div>
    );

    const StepMechVetting = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setStep('mech_skills')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Verification Steps</h1>
                <p className="text-slate-400 text-sm">Complete the following checks to activate your mechanic account.</p>
            </div>

            <div className="flex flex-col gap-4">
                {/* ID Upload */}
                <div className="bg-brand-dark border border-white/10 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                                <span className="material-symbols-outlined">id_card</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">1. ID Upload</h3>
                                <p className="text-xs text-slate-400 mt-1 leading-tight max-w-[200px]">Upload a clear photo of your driver's license or government ID.</p>
                            </div>
                        </div>
                        <span className="bg-amber-500/20 text-amber-500 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-amber-500"></span> Pending
                        </span>
                    </div>
                    <button className="w-full mt-3 border border-dashed border-white/20 bg-white/5 hover:bg-white/10 rounded-xl py-3 text-sm font-bold text-slate-300 flex items-center justify-center gap-2 transition-colors">
                        <span className="material-symbols-outlined">cloud_upload</span>
                        Tap to upload ID
                    </button>
                </div>

                {/* Selfie Check */}
                <div className="bg-brand-dark/50 border border-white/5 rounded-2xl p-5 opacity-60">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400">
                                <span className="material-symbols-outlined">face</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-300">2. Selfie Check</h3>
                                <p className="text-xs text-slate-500 mt-1 leading-tight max-w-[200px]">Take a quick selfie to verify that it matches your ID photo.</p>
                            </div>
                        </div>
                        <span className="bg-slate-700 text-slate-400 text-[10px] font-bold px-2 py-1 rounded-full">LOCKED</span>
                    </div>
                </div>

                {/* Certificates */}
                <div className="bg-brand-dark/50 border border-white/5 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400">
                                <span className="material-symbols-outlined">workspace_premium</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">3. Certificates</h3>
                                <p className="text-xs text-slate-400 mt-1 leading-tight max-w-[200px]">Upload ASE or manufacturer certifications to boost your profile.</p>
                            </div>
                        </div>
                        <span className="bg-brand-teal/20 text-brand-teal text-[10px] font-bold px-2 py-1 rounded-full">OPTIONAL</span>
                    </div>
                    <button className="text-brand-teal text-sm font-bold flex items-center gap-1 mt-2 ml-14 hover:underline">
                        <span className="material-symbols-outlined text-lg">add_circle</span> Add Document
                    </button>
                </div>
            </div>

            <div className="mt-auto pt-6">
                <div className="flex items-start gap-3 mb-6">
                    <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center shrink-0 mt-0.5"></div>
                    <p className="text-xs text-slate-400 leading-tight">
                        I agree to the <span className="text-brand-teal">47 Auto Code of Conduct</span> and confirm that the uploaded documents are valid.
                    </p>
                </div>

                <button
                    onClick={() => setStep('mech_payout')}
                    className="w-full bg-brand-teal hover:bg-brand-tealLight text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-teal/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    Submit for Review
                </button>
            </div>
        </div>
    );

    const StepMechPayout = () => (
        <div className="flex flex-col h-full min-h-screen bg-brand-navy px-6 pt-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setStep('mech_vetting')} className="text-white">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center leading-none mx-auto pr-6">
                    <span className="text-xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                    <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                </div>
            </div>

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-2">Payout Setup</h1>
                <h2 className="text-xl font-bold text-white">Payment Method</h2>
                <p className="text-slate-400 text-sm mt-2">Add your mobile money details to receive earnings directly to your account.</p>
            </div>

            <div className="bg-brand-teal/10 border border-brand-teal/30 rounded-xl p-4 flex gap-3 mb-8">
                <span className="material-symbols-outlined text-brand-teal">lock</span>
                <div>
                    <h3 className="font-bold text-white text-sm">Bank-Grade Security</h3>
                    <p className="text-xs text-slate-300 mt-1">Your payment information is encrypted and stored securely.</p>
                </div>
            </div>

            <div className="bg-brand-dark border border-white/10 rounded-2xl p-6 flex flex-col gap-6">
                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Mobile Money Provider</label>
                    <div className="relative">
                        <select className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 px-4 text-white text-sm appearance-none focus:outline-none focus:border-brand-teal">
                            <option>Select Provider</option>
                            <option>MTN Mobile Money</option>
                            <option>Airtel Money</option>
                            <option>Zamtel</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-400 pointer-events-none">expand_more</span>
                    </div>
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Phone Number</label>
                    <div className="flex items-center bg-brand-navy border border-white/10 rounded-xl overflow-hidden">
                        <div className="bg-white/5 px-4 py-3 text-sm font-bold text-slate-300 border-r border-white/10">+260</div>
                        <input type="text" placeholder="XX XXX XXXX" className="flex-1 bg-transparent border-none py-3 px-4 text-white text-sm focus:ring-0 placeholder:text-slate-600" />
                    </div>
                </div>

                <div className="bg-brand-coral/10 border border-brand-coral/20 rounded-xl p-3 flex gap-3">
                    <span className="material-symbols-outlined text-brand-coral text-sm mt-0.5">info</span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                        <span className="font-bold text-brand-coral">Important:</span> Account name must match your ID name for successful payouts. Mismatched names may result in delayed payments.
                    </p>
                </div>
            </div>

            <div className="mt-auto">
                <p className="text-center text-[10px] text-slate-500 mb-4">
                    By tapping "Save & Continue", you agree to our <span className="text-brand-teal">Payment Terms</span>.
                </p>
                <button
                    onClick={handleFinishOnboarding}
                    className="w-full bg-brand-teal hover:bg-brand-tealLight text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-teal/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    Save & Continue <span className="material-symbols-outlined">arrow_forward</span>
                </button>
            </div>
        </div>
    );

    // --- RENDER CURRENT STEP ---
    switch (step) {
        case 'login': return <StepLogin />;
        case 'role': return <StepRole />;
        case 'user_car': return <StepUserCar />;
        case 'user_driving': return <StepUserDriving />;
        case 'user_reminders': return <StepUserReminders />;
        case 'user_location': return <StepUserLocation />;
        case 'mech_profile': return <StepMechProfile />;
        case 'mech_skills': return <StepMechSkills />;
        case 'mech_vetting': return <StepMechVetting />;
        case 'mech_payout': return <StepMechPayout />;
        default: return <StepLogin />;
    }
};

export default Onboarding;