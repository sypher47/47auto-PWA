import React from 'react';
import { Product } from '../types';

import oilImg from '../assets/engine_oil_bottle_1768498977555.png';
import brakesImg from '../assets/brake_pads_set_1768498992047.png';
import filterImg from '../assets/car_air_filter_1768499006268.png';
import batteryImg from '../assets/car_battery_1768499022693.png';

const products: Product[] = [
    {
        id: '1',
        brand: 'VALVOLINE',
        name: 'Full Synthetic Motor Oil 5W-30',
        partNumber: 'VV3603405',
        price: 950, // Converted to approx Kwacha
        image: oilImg,
        stockStatus: 'In Stock',
        stockColor: 'text-emerald-400 bg-emerald-500/10',
        fits: true,
        compareTo: 'Castrol'
    },
    {
        id: '2',
        brand: 'BREMBO',
        name: 'Ceramic Brake Pads (Front)',
        partNumber: 'P06085N',
        price: 1800,
        image: brakesImg,
        stockStatus: 'In Stock',
        stockColor: 'text-emerald-400 bg-emerald-500/10',
        fits: true,
        compareTo: 'Akebono'
    },
    {
        id: '3',
        brand: 'K&N',
        name: 'High Flow Air Filter Replacement',
        partNumber: '33-2287',
        price: 450,
        image: filterImg,
        stockStatus: 'Low Stock',
        stockColor: 'text-amber-400 bg-amber-500/10',
        fits: false,
        compareTo: 'OEM'
    },
    {
        id: '4',
        brand: 'DIEHARD',
        name: 'Gold Battery, Group Size 35',
        partNumber: 'DHG-35',
        price: 3200,
        image: batteryImg,
        stockStatus: 'In Stock',
        stockColor: 'text-emerald-400 bg-emerald-500/10',
        fits: true,
        compareTo: 'Optima'
    }
];

const Shop: React.FC = () => {
    return (
        <div className="min-h-screen bg-brand-navy text-white pb-24">
            {/* Header */}
            <header className="sticky top-0 z-20 bg-brand-navy/95 backdrop-blur border-b border-white/5">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                        <button className="material-symbols-outlined text-white">menu</button>
                        <div className="flex flex-col items-center leading-none">
                            <span className="text-2xl font-black text-brand-coral tracking-tighter" style={{ lineHeight: 0.8 }}>47</span>
                            <span className="bg-white text-brand-navy text-[8px] font-bold px-1 py-[1px] rounded-[1px] tracking-widest">AUTO</span>
                        </div>
                    </div>
                    <div className="relative">
                        <span className="material-symbols-outlined text-white text-3xl">shopping_cart</span>
                        <span className="absolute -top-1 -right-1 bg-brand-coral text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
                    </div>
                </div>

                {/* Car Selector Bar */}
                <div className="bg-brand-dark/30 px-4 py-2 flex justify-between items-center border-y border-white/5">
                    <div className="flex items-center gap-2 text-slate-300">
                        <span className="material-symbols-outlined text-lg">directions_car</span>
                        <span className="text-xs font-bold">Shopping for: 2018 Ford F-150</span>
                    </div>
                    <button className="text-xs font-bold text-brand-teal underline">Change</button>
                </div>

                {/* Search */}
                <div className="p-3">
                    <div className="flex items-center bg-brand-dark border border-white/10 rounded-xl px-3 h-12 focus-within:border-brand-teal transition-colors">
                        <span className="material-symbols-outlined text-slate-500">search</span>
                        <input type="text" placeholder="Search parts, brands, or VIN..." className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-sm px-2 font-medium placeholder:text-slate-500 text-white" />
                        <span className="material-symbols-outlined text-slate-500">mic</span>
                    </div>
                </div>
            </header>

            <main className="max-w-md mx-auto pt-2 flex flex-col gap-4">

                {/* Promo Banner */}
                <div className="mx-4 relative overflow-hidden rounded-xl bg-brand-dark text-white shadow-lg border border-white/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
                    <div className="relative z-10 p-5 flex flex-col items-start gap-1">
                        <h2 className="text-xl font-bold">Need a mechanic?</h2>
                        <p className="text-xs text-slate-300 max-w-[180px] mb-2">Expert installation at your home or office.</p>
                        <button className="bg-brand-coral hover:bg-brand-coral/90 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg shadow-brand-coral/30">
                            <span className="material-symbols-outlined text-base">calendar_month</span>
                            Book Service
                        </button>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar">
                    {['All', 'Oil & Fluids', 'Brakes', 'Filters', 'Batteries', 'Tires'].map((cat, i) => (
                        <button key={cat} className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold transition-colors ${i === 1 ? 'bg-brand-teal text-white shadow-lg shadow-brand-teal/20' : 'bg-brand-dark/50 border border-white/5 text-slate-300 hover:bg-white/5'}`}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Product List */}
                <div className="px-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-white">Recommended Parts</h3>
                        <button className="text-brand-teal text-sm font-bold">View All</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {products.map(product => (
                            <div key={product.id} className="bg-brand-dark rounded-xl p-2 border border-white/5 shadow-sm flex gap-3">
                                <div className="w-28 h-28 bg-white rounded-lg border border-white/10 flex items-center justify-center p-2 relative shrink-0">
                                    {product.fits && (
                                        <div className="absolute top-1 left-1 bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-0.5 z-10 border border-emerald-200">
                                            <span className="material-symbols-outlined text-[10px]">check_circle</span>
                                            FITS
                                        </div>
                                    )}
                                    <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                                </div>
                                <div className="flex-1 flex flex-col py-1">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{product.brand}</span>
                                    <h4 className="font-bold text-white text-sm leading-tight mb-1">{product.name}</h4>
                                    <p className="text-xs text-slate-500 mb-2">Part #: {product.partNumber}</p>

                                    <div className="flex items-center gap-2 mb-auto">
                                        <span className="text-lg font-bold text-brand-teal">K{product.price.toLocaleString()}</span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.stockColor}`}>{product.stockStatus}</span>
                                    </div>

                                    <div className="flex items-end justify-between mt-2">
                                        <span className="text-[10px] font-medium text-slate-500">Compare to {product.compareTo}</span>
                                        <button className="w-8 h-8 rounded-lg bg-brand-teal flex items-center justify-center text-white shadow-md hover:bg-brand-teal/90 active:scale-95 transition-all">
                                            <span className="material-symbols-outlined text-xl">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Shop;