'use client';

import { Package, Factory, Store, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';

// Stat Card Component
function StatCard({
    title,
    value,
    icon: Icon,
    trend,
    trendValue,
    gradientClass,
}: {
    title: string;
    value: number | string;
    icon: any;
    trend?: 'up' | 'down';
    trendValue?: string;
    gradientClass: string;
}) {
    return (
        <div className={`relative ${gradientClass} rounded-xl p-6 text-white shadow-sunrise hover-lift overflow-hidden`}>
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <Icon className="w-full h-full" />
            </div>

            <div className="relative z-10">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur rounded-lg mb-4">
                    <Icon className="w-6 h-6" />
                </div>

                {/* Value */}
                <h3 className="text-4xl font-bold mb-1">{value.toLocaleString()}</h3>

                {/* Title */}
                <p className="text-white/90 text-sm font-medium mb-2">{title}</p>

                {/* Trend */}
                {trend && trendValue && (
                    <div className="flex items-center gap-1 text-xs">
                        {trend === 'up' ? (
                            <TrendingUp className="w-4 h-4" />
                        ) : (
                            <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-medium">{trendValue}</span>
                        <span className="text-white/70">from last month</span>
                    </div>
                )}
            </div>
        </div>
    );
}

// Recent Activity Row Component
function ActivityRow({
    time,
    plywoodId,
    checkpoint,
    user,
    status,
}: {
    time: string;
    plywoodId: string;
    checkpoint: string;
    user: string;
    status: 'delivered' | 'in-transit' | 'pending';
}) {
    const statusConfig = {
        delivered: { bg: 'bg-green-100', text: 'text-green-700', label: 'Delivered' },
        'in-transit': { bg: 'bg-blue-100', text: 'text-blue-700', label: 'In Transit' },
        pending: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Pending' },
    };

    const config = statusConfig[status];

    return (
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-smooth">
            <td className="px-4 py-3 text-sm text-gray-600">{time}</td>
            <td className="px-4 py-3 text-sm font-medium text-sunrise-coral">{plywoodId}</td>
            <td className="px-4 py-3 text-sm text-gray-700">{checkpoint}</td>
            <td className="px-4 py-3 text-sm text-gray-600">{user}</td>
            <td className="px-4 py-3">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                    {config.label}
                </span>
            </td>
        </tr>
    );
}

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Plywood"
                    value={5000}
                    icon={Package}
                    trend="up"
                    trendValue="+12%"
                    gradientClass="bg-gradient-to-br from-blue-500 to-blue-600"
                />
                <StatCard
                    title="In Manufacturing"
                    value={800}
                    icon={Factory}
                    trend="up"
                    trendValue="+5%"
                    gradientClass="bg-sunrise-gradient"
                />
                <StatCard
                    title="At Dealers"
                    value={2000}
                    icon={Store}
                    trend="down"
                    trendValue="-3%"
                    gradientClass="bg-sunrise-gradient-pink"
                />
                <StatCard
                    title="Delivered"
                    value={200}
                    icon={CheckCircle}
                    trend="up"
                    trendValue="+18%"
                    gradientClass="bg-sunrise-gradient-gold"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Inventory by Checkpoint (2/3 width) */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Inventory by Checkpoint</h2>

                    <div className="space-y-4">
                        {[
                            { label: 'Manufacturing', value: 800, color: 'bg-sunrise-orange' },
                            { label: 'Quality Check', value: 200, color: 'bg-blue-500' },
                            { label: 'Warehouse', value: 1500, color: 'bg-sunrise-pink' },
                            { label: 'In Transit', value: 300, color: 'bg-purple-500' },
                            { label: 'At Dealers', value: 2000, color: 'bg-sunrise-amber' },
                            { label: 'Delivered', value: 200, color: 'bg-green-500' },
                        ].map((item, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-medium text-gray-700">{item.label}</span>
                                    <span className="font-bold text-gray-900">{item.value}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                    <div
                                        className={`${item.color} h-full rounded-full transition-all duration-500`}
                                        style={{ width: `${(item.value / 5000) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Distribution (1/3 width) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Category Distribution</h2>

                    <div className="space-y-3">
                        {[
                            { label: '18mm Marine', percentage: 45, color: 'bg-sunrise-coral' },
                            { label: '12mm Commercial', percentage: 30, color: 'bg-sunrise-orange' },
                            { label: '6mm Flexi', percentage: 15, color: 'bg-sunrise-pink' },
                            { label: 'Other', percentage: 10, color: 'bg-gray-400' },
                        ].map((item, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                    <span className="text-sm font-bold text-gray-900">{item.percentage}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                    <div
                                        className={`${item.color} h-full rounded-full transition-all duration-500`}
                                        style={{ width: `${item.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Donut Chart Placeholder */}
                    <div className="mt-6 flex items-center justify-center">
                        <div className="relative w-40 h-40">
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-sunrise-coral via-sunrise-orange to-sunrise-pink shadow-sunrise"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900">5K</p>
                                        <p className="text-xs text-gray-500">Total</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
                    <button className="text-sm text-sunrise-coral hover:text-sunrise-orange font-medium transition-smooth">
                        View All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-gray-200">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Plywood ID</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Checkpoint</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <ActivityRow
                                time="2 min ago"
                                plywoodId="PW-2024-00123"
                                checkpoint="Delivered"
                                user="Ramesh Kumar"
                                status="delivered"
                            />
                            <ActivityRow
                                time="15 min ago"
                                plywoodId="PW-2024-00124"
                                checkpoint="In Transit"
                                user="ABC Traders"
                                status="in-transit"
                            />
                            <ActivityRow
                                time="1 hour ago"
                                plywoodId="PW-2024-00125"
                                checkpoint="Quality Check"
                                user="Suresh Sharma"
                                status="pending"
                            />
                            <ActivityRow
                                time="2 hours ago"
                                plywoodId="PW-2024-00126"
                                checkpoint="Delivered"
                                user="XYZ Distributors"
                                status="delivered"
                            />
                            <ActivityRow
                                time="3 hours ago"
                                plywoodId="PW-2024-00127"
                                checkpoint="Warehouse"
                                user="Mukesh Singh"
                                status="pending"
                            />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
