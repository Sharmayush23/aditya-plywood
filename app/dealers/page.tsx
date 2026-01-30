'use client';

import { useState } from 'react';
import {
    Users,
    Plus,
    MapPin,
    Phone,
    TrendingUp,
    Package,
    Store,
    Star,
    Search,
    MoreVertical,
    ExternalLink,
    Target,
    User,
    CheckCircle
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';

const dealersData = [
    { id: 1, name: 'ABC Traders', contact: 'Rajesh Kumar', phone: '+91 98765-43210', location: 'Ludhiana, Punjab', received: 500, sold: 320, stock: 180, rating: 4.5, trend: 'up' },
    { id: 2, name: 'XYZ Distributors', contact: 'Sanjay Gupta', phone: '+91 98123-45678', location: 'Jalandhar, Punjab', received: 850, sold: 600, stock: 250, rating: 4.8, trend: 'up' },
    { id: 3, name: 'PQR Enterprises', contact: 'Amit Sharma', phone: '+91 99887-76655', location: 'Amritsar, Punjab', received: 120, sold: 80, stock: 40, rating: 3.9, trend: 'neutral' },
    { id: 4, name: 'LMN Wood House', contact: 'Vikram Singh', phone: '+91 94567-12345', location: 'Bathinda, Punjab', received: 340, sold: 120, stock: 220, rating: 3.2, trend: 'down' },
];

function DealerCard({ dealer }: { dealer: typeof dealersData[0] }) {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-sunrise-lg transition-smooth group relative overflow-hidden flex flex-col">
            {/* Status Dot */}
            <div className={`absolute top-6 right-6 w-3 h-3 rounded-full ${dealer.trend === 'up' ? 'bg-green-500' : dealer.trend === 'down' ? 'bg-red-500' : 'bg-orange-500'
                } border-2 border-white shadow-sm ring-4 ring-gray-50`} />

            <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-sunrise-gradient rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-sunrise">
                    {dealer.name.charAt(0)}
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-sunrise-orange transition-smooth">{dealer.name}</h3>
                    <div className="flex items-center gap-1.5 mt-1 text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="text-xs font-bold">{dealer.location}</span>
                    </div>
                </div>
            </div>

            <div className="space-y-4 flex-1">
                <div className="flex flex-col gap-1 px-4 py-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                    <div className="flex items-center justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> Contact</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> Phone</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-gray-800">{dealer.contact}</span>
                        <span className="font-bold text-gray-600">{dealer.phone}</span>
                    </div>
                </div>

                {/* Performance Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-1">
                            <Package className="w-3 h-3" /> Received
                        </p>
                        <p className="text-lg font-black text-blue-700 mt-1">{dealer.received}</p>
                    </div>
                    <div className="p-3 bg-green-50/50 rounded-2xl border border-green-100/50">
                        <p className="text-[10px] font-black text-green-400 uppercase tracking-widest flex items-center gap-1">
                            <Store className="w-3 h-3" /> Sold
                        </p>
                        <p className="text-lg font-black text-green-700 mt-1">{dealer.sold}</p>
                    </div>
                </div>

                <div className="flex items-center justify-between px-2 pt-2">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-sunrise-gold fill-sunrise-gold" />
                        <span className="text-sm font-black text-gray-900">{dealer.rating}</span>
                        <span className="text-xs font-bold text-gray-400">/5.0</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-sunrise-cream/30 rounded-full border border-sunrise-orange/10">
                        <Target className="w-3.5 h-3.5 text-sunrise-orange" />
                        <span className="text-xs font-bold text-sunrise-orange">{dealer.stock} In Stock</span>
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100 flex gap-2">
                <button className="flex-1 py-2.5 bg-sunrise-gradient text-white rounded-xl text-sm font-bold shadow-sunrise hover:shadow-sunrise-lg active:scale-95 transition-smooth flex items-center justify-center gap-2">
                    View Details <ExternalLink className="w-4 h-4" />
                </button>
                <button className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:text-gray-600 hover:bg-gray-100 transition-smooth">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

export default function DealersPage() {
    const [search, setSearch] = useState('');

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-7xl mx-auto space-y-6">
                        {/* Page Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center text-sunrise-orange">
                                    <Users className="w-8 h-8" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-black text-gray-900">Dealer Network</h1>
                                    <p className="text-gray-500 font-medium">Manage and track your 12 active dealers worldwide</p>
                                </div>
                            </div>
                            <button className="inline-flex items-center gap-2 bg-sunrise-gradient text-white px-6 py-4 rounded-2xl font-black shadow-sunrise hover:shadow-sunrise-lg transform hover:-translate-y-0.5 transition-smooth">
                                <Plus className="w-5 h-5" />
                                Add New Dealer
                            </button>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                                    <TrendingUp className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Growth</p>
                                    <p className="text-xl font-black text-gray-900">+22.4%</p>
                                </div>
                            </div>
                            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-500">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Deliveries</p>
                                    <p className="text-xl font-black text-gray-900">1,240</p>
                                </div>
                            </div>
                            {/* Add more as needed */}
                        </div>

                        {/* Filter & Search */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search dealers by name, location or contact..."
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-3xl shadow-sm text-sm focus:ring-2 focus:ring-sunrise-orange focus:border-transparent outline-none transition-smooth"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center gap-2 bg-white rounded-3xl p-1 shadow-sm border border-gray-100">
                                {['All Regions', 'Punjab', 'Haryana', 'Delhi'].map((region) => (
                                    <button key={region} className="px-5 py-3 rounded-2xl text-xs font-black text-gray-500 hover:bg-gray-50 transition-smooth">
                                        {region}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Dealer Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {dealersData.map((dealer) => (
                                <DealerCard key={dealer.id} dealer={dealer} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

import { User, CheckCircle } from 'lucide-react';
