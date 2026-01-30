'use client';

import {
    ArrowLeft,
    Download,
    Share2,
    QrCode,
    CheckCircle2,
    Clock,
    User,
    MessageSquare,
    Truck,
    MapPin,
    Calendar
} from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import { use } from 'react';

const journeyData = [
    { checkpoint: 'Manufacturing', status: 'Completed', date: 'Jan 15, 2024', time: '2:30 PM', user: 'Ramesh Kumar', duration: 'Started', remarks: 'Quality batch #45', icon: CheckCircle2 },
    { checkpoint: 'Quality Check', status: 'Completed', date: 'Jan 15, 2024', time: '4:15 PM', user: 'Suresh Sharma', duration: '1h 45m', remarks: 'All checks passed', icon: CheckCircle2 },
    { checkpoint: 'Warehouse', status: 'Completed', date: 'Jan 16, 2024', time: '9:00 AM', user: 'Mukesh Singh', duration: '16h 45m', remarks: 'Stored in Section A-12', icon: CheckCircle2 },
    { checkpoint: 'Dispatched', status: 'Completed', date: 'Jan 18, 2024', time: '11:30 AM', user: 'Rajesh Gupta', duration: '2 days', remarks: 'Batch of 50 sheets assigned to ABC Traders. Truck #PB-01-AB-1234', icon: Truck },
    { checkpoint: 'Received at Dealer', status: 'Completed', date: 'Jan 19, 2024', time: '10:00 AM', user: 'ABC Traders', duration: '22h 30m', remarks: 'All sheets in good condition', icon: MapPin },
    { checkpoint: 'Delivered to Customer', status: 'Completed', date: 'Jan 25, 2024', time: '3:45 PM', user: 'ABC Traders', duration: '6 days', remarks: 'Customer: Sharma Construction. Site: Green Valley Apartments, Ludhiana.', icon: CheckCircle2 },
];

export default function JourneyPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams.id;

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-4xl mx-auto space-y-8">
                        {/* Breadcrumb & Navigation */}
                        <div className="flex items-center justify-between">
                            <Link href="/plywood" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-sunrise-orange transition-smooth">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Plywood List
                            </Link>
                            <div className="flex gap-2">
                                <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-sunrise-orange hover:border-sunrise-orange transition-smooth shadow-sm">
                                    <Share2 className="w-5 h-5" />
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-sunrise-orange hover:border-sunrise-orange transition-smooth shadow-sm text-sm font-bold">
                                    <Download className="w-4 h-4" />
                                    Full Report (PDF)
                                </button>
                            </div>
                        </div>

                        {/* Main Header Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-sunrise-gradient opacity-10 rounded-bl-[100px]" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-3xl font-black text-gray-900">{id}</h1>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-black rounded-full border border-green-200">
                                            DELIVERED
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4 text-sunrise-orange" />
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Category:</span>
                                            <span className="text-sm font-bold text-gray-900">18mm Marine Grade A</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-sunrise-orange" />
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Order #:</span>
                                            <span className="text-sm font-bold text-gray-900">ORD-2024-456</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <UserCheck className="w-4 h-4 text-sunrise-orange" />
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Dealer:</span>
                                            <span className="text-sm font-bold text-gray-900">ABC Traders</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-sunrise-orange" />
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Created:</span>
                                            <span className="text-sm font-bold text-gray-900">Jan 15, 2024</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 min-w-[160px]">
                                    <div className="w-24 h-24 bg-white p-2 rounded-lg shadow-inner border border-gray-200">
                                        <QrCode className="w-full h-full text-gray-900" />
                                    </div>
                                    <button className="text-xs font-bold text-sunrise-coral hover:underline flex items-center gap-1">
                                        <Download className="w-3 h-3" /> Download QR
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Journey Timeline */}
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-[34px] top-4 bottom-4 w-1 bg-gradient-to-b from-green-500 via-green-400 to-green-500 rounded-full" />

                            <div className="space-y-6">
                                {journeyData.map((step, index) => {
                                    const Icon = step.icon;
                                    return (
                                        <div key={index} className="flex gap-8 relative group">
                                            {/* Timeline Dot */}
                                            <div className="relative z-10 mt-1">
                                                <div className="w-[70px] h-[70px] bg-white rounded-full p-1.5 shadow-md border-4 border-green-50 border-gradient flex items-center justify-center">
                                                    <div className="w-full h-full bg-green-500 rounded-full flex items-center justify-center text-white shadow-inner">
                                                        <Icon className="w-8 h-8" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content Card */}
                                            <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-smooth relative">
                                                <div className="absolute top-6 right-6 flex items-center gap-2">
                                                    <span className="px-2 py-0.5 bg-gray-100 text-[10px] font-black text-gray-500 rounded-md uppercase tracking-widest">
                                                        {step.duration}
                                                    </span>
                                                </div>

                                                <div className="space-y-4">
                                                    <div>
                                                        <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                                                            {step.checkpoint}
                                                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                                                        </h3>
                                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                                                            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                                                                <Calendar className="w-3.5 h-3.5" /> {step.date}
                                                            </span>
                                                            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                                                                <Clock className="w-3.5 h-3.5" /> {step.time}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-50">
                                                        <div className="flex items-start gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-sunrise-cream flex items-center justify-center text-sunrise-orange flex-shrink-0">
                                                                <User className="w-4 h-4" />
                                                            </div>
                                                            <div className="space-y-0.5">
                                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Operator</p>
                                                                <p className="text-sm font-bold text-gray-800">{step.user}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-start gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 flex-shrink-0">
                                                                <MessageSquare className="w-4 h-4" />
                                                            </div>
                                                            <div className="space-y-0.5">
                                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Remarks</p>
                                                                <p className="text-sm font-medium text-gray-700 leading-relaxed italic">"{step.remarks}"</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-12 text-center pb-20">
                            <Link href="/plywood" className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-8 py-3 rounded-xl font-bold shadow-sm hover:bg-gray-50 transition-smooth">
                                Back to Inventory
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

import { Package, UserCheck } from 'lucide-react';
