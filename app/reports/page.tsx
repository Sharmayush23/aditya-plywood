'use client';

import { useState } from 'react';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    Download,
    Calendar,
    Filter,
    Package,
    Truck,
    CheckCircle,
    AlertCircle,
    ChevronRight,
    Medal
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import Link from 'next/link';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const lineData = [
    { name: 'Jan 01', production: 400, delivery: 240 },
    { name: 'Jan 05', production: 300, delivery: 139 },
    { name: 'Jan 10', production: 200, delivery: 980 },
    { name: 'Jan 15', production: 278, delivery: 390 },
    { name: 'Jan 20', production: 189, delivery: 480 },
    { name: 'Jan 25', production: 239, delivery: 380 },
    { name: 'Jan 30', production: 349, delivery: 430 },
];

const barData = [
    { name: '18mm Marine', sales: 4000 },
    { name: '12mm Comm', sales: 3000 },
    { name: '6mm Flexi', sales: 2000 },
    { name: '18mm BWP', sales: 2780 },
    { name: '12mm MR', sales: 1890 },
];

const pieData = [
    { name: 'Manufacturing', value: 800 },
    { name: 'Warehouse', value: 1500 },
    { name: 'Transit', value: 300 },
    { name: 'Dealers', value: 2000 },
    { name: 'Delivered', value: 200 },
];

const COLORS = ['#FF6B6B', '#FF8E53', '#FF6B9D', '#FFA500', '#10B981'];

export default function ReportsPage() {
    const [dateRange, setDateRange] = useState('Last 30 Days');

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
                    <div className="max-w-7xl mx-auto space-y-8 pb-10">

                        {/* Page Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-sunrise-gradient rounded-2xl flex items-center justify-center text-white shadow-sunrise">
                                    <BarChart3 className="w-8 h-8" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-black text-gray-900">Reports & Analytics</h1>
                                    <p className="text-gray-500 font-bold">Comprehensive insights into your plywood lifecycle</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="bg-white border border-gray-100 rounded-2xl p-1 flex shadow-sm">
                                    {['PDF', 'EXCEL', 'CSV'].map((type) => (
                                        <button key={type} className="px-4 py-2 hover:bg-gray-50 rounded-xl text-[10px] font-black text-gray-500 flex items-center gap-2 transition-smooth">
                                            <Download className="w-3.5 h-3.5" /> {type}
                                        </button>
                                    ))}
                                </div>
                                <button className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-500 hover:text-sunrise-orange transition-smooth">
                                    <Filter className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: 'Total Production', value: '5,000', change: '+12%', trend: 'up', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
                                { label: 'Total Dispatched', value: '3,200', change: '+8%', trend: 'up', icon: Truck, color: 'text-sunrise-orange', bg: 'bg-sunrise-cream' },
                                { label: 'Total Delivered', value: '2,800', change: '+15%', trend: 'up', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
                                { label: 'In Transit', value: '400', change: '-2%', trend: 'down', icon: AlertCircle, color: 'text-sunrise-pink', bg: 'bg-sunrise-cream/20' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover-lift relative overflow-hidden group">
                                    <div className={`absolute -right-4 -bottom-4 w-20 h-20 ${stat.bg} opacity-30 rounded-full blur-2xl group-hover:scale-150 transition-all duration-500`} />
                                    <div className="flex flex-col gap-4 relative z-10">
                                        <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color}`}>
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-3xl font-black text-gray-900 leading-none">{stat.value}</h4>
                                            <div className="flex items-center gap-2 mt-2">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                                <div className={`flex items-center gap-0.5 text-[10px] font-black ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'} bg-gray-50 px-1.5 py-0.5 rounded`}>
                                                    {stat.trend === 'up' ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                                                    {stat.change}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Main Dashboard Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                            {/* Left Column (Charts) */}
                            <div className="lg:col-span-2 space-y-8">

                                {/* Production vs Delivery Trend */}
                                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h3 className="text-xl font-black text-gray-900">Production vs Delivery Trend</h3>
                                            <p className="text-xs text-gray-400 font-bold mt-1">Real-time throughput analysis</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full bg-sunrise-orange" />
                                                <span className="text-[10px] font-black text-gray-400 tracking-wider">PRODUCTION</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full bg-blue-500" />
                                                <span className="text-[10px] font-black text-gray-400 tracking-wider">DELIVERY</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-[300px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={lineData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#9ca3af' }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#9ca3af' }} />
                                                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                                                <Line type="monotone" dataKey="production" stroke="#FF8E53" strokeWidth={4} dot={{ r: 4, fill: '#FF8E53' }} activeDot={{ r: 8 }} />
                                                <Line type="monotone" dataKey="delivery" stroke="#3B82F6" strokeWidth={4} dot={{ r: 4, fill: '#3B82F6' }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Grid of smaller charts */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                                        <h3 className="text-lg font-black text-gray-900 mb-6">Category Performance</h3>
                                        <div className="h-[250px] w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={barData} layout="vertical">
                                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                                                    <XAxis type="number" hide />
                                                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#4b5563' }} width={100} />
                                                    <Tooltip />
                                                    <Bar dataKey="sales" fill="url(#sunriseGradient)" radius={[0, 10, 10, 0]}>
                                                        <defs>
                                                            <linearGradient id="sunriseGradient" x1="0" y1="0" x2="1" y2="0">
                                                                <stop offset="0%" stopColor="#FF6B6B" />
                                                                <stop offset="100%" stopColor="#FF8E53" />
                                                            </linearGradient>
                                                        </defs>
                                                    </Bar>
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                                        <h3 className="text-lg font-black text-gray-900 mb-6">Checkpoint Distribution</h3>
                                        <div className="h-[250px] w-full flex items-center justify-center">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie
                                                        data={pieData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {pieData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip />
                                                </PieChart>
                                            </ResponsiveContainer>
                                            <div className="absolute flex flex-col items-center">
                                                <span className="text-xs font-black text-gray-400">TOTAL</span>
                                                <span className="text-2xl font-black text-gray-900">4.8K</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column (Widgets) */}
                            <div className="space-y-8">

                                {/* Top Dealers Widget */}
                                <div className="bg-gradient-to-br from-sunrise-deep-purple to-sunrise-dark-navy p-6 rounded-[2rem] shadow-sunrise text-white">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-black">Top Performers</h3>
                                        <Medal className="w-5 h-5 text-sunrise-gold" />
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            { name: 'ABC Traders', sales: 320, rank: 1, color: 'bg-sunrise-gold' },
                                            { name: 'XYZ Distributors', sales: 280, rank: 2, color: 'bg-gray-300' },
                                            { name: 'PQR Enterprises', sales: 250, rank: 3, color: 'bg-sunrise-orange/80' },
                                        ].map((dealer, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 bg-white/10 rounded-2xl hover:bg-white/15 transition-smooth">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 ${dealer.color} rounded-lg flex items-center justify-center text-xs font-black text-white`}>
                                                        {dealer.rank}
                                                    </div>
                                                    <span className="text-sm font-bold">{dealer.name}</span>
                                                </div>
                                                <span className="text-sm font-black">{dealer.sales}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full mt-6 py-3 border border-white/20 rounded-2xl text-xs font-black hover:bg-white/10 transition-smooth">
                                        VIEW FULL RANKINGS
                                    </button>
                                </div>

                                {/* Alerts Widget */}
                                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
                                    <div className="flex items-center gap-2 text-red-500 mb-4">
                                        <AlertCircle className="w-5 h-5" />
                                        <h3 className="text-lg font-black">Aging Stock Alerts</h3>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                                            <p className="text-xs font-black text-red-700">120 sheets stuck at Warehouse</p>
                                            <p className="text-[10px] text-red-500 font-bold mt-1">PENDING FOR 15 DAYS</p>
                                        </div>
                                        <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                            <p className="text-xs font-black text-orange-700">45 sheets at Dealer ABC</p>
                                            <p className="text-[10px] text-orange-500 font-bold mt-1">PENDING FOR 22 DAYS</p>
                                        </div>
                                    </div>
                                    <Link href="/plywood" className="flex items-center justify-center gap-2 w-full mt-6 text-xs font-black text-gray-400 hover:text-sunrise-orange transition-smooth">
                                        INVESTIGATE NOW <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                {/* Monthly Goals Widget */}
                                <div className="bg-sunrise-gradient p-6 rounded-[2rem] text-white shadow-sunrise relative overflow-hidden">
                                    <div className="relative z-10">
                                        <h3 className="text-lg font-black">Monthly Sales Goal</h3>
                                        <div className="mt-4 flex items-end gap-2">
                                            <span className="text-4xl font-black">74%</span>
                                            <span className="text-xs font-bold mb-1 opacity-80">of 10,000 sheets</span>
                                        </div>
                                        <div className="w-full h-2 bg-white/20 rounded-full mt-4 overflow-hidden">
                                            <div className="h-full bg-white w-[74%]" />
                                        </div>
                                        <p className="text-[10px] font-bold mt-4 opacity-80 uppercase tracking-widest">2,600 sheets remaining to target</p>
                                    </div>
                                    <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full" />
                                </div>
                            </div>

                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}
