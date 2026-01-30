'use client';

import { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    Download,
    MoreVertical,
    Eye,
    Edit,
    Trash2,
    AlertTriangle,
    QrCode
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import Link from 'next/link';
import { AddPlywoodModal } from '@/components/plywood/AddPlywoodModal';

const plywoodData = [
    { id: 'PW-2024-00123', category: '18mm Marine Grade A', checkpoint: 'Delivered', dealer: 'ABC Traders', date: '2024-01-25', status: 'Delivered' },
    { id: 'PW-2024-00124', category: '12mm Commercial', checkpoint: 'In Transit', dealer: 'XYZ Distributors', date: '2024-01-28', status: 'In Transit' },
    { id: 'PW-2024-00125', category: '6mm Flexi', checkpoint: 'Quality Check', dealer: '-', date: '2024-01-29', status: 'Active' },
    { id: 'PW-2024-00126', category: '18mm Marine BWP', checkpoint: 'Warehouse', dealer: '-', date: '2024-01-27', status: 'Active' },
    { id: 'PW-2024-00127', category: '12mm MR Grade', checkpoint: 'Manufacturing', dealer: '-', date: '2024-01-30', status: 'Active' },
];

export default function PlywoodManagementPage() {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const statusColors = {
        'Delivered': 'bg-green-100 text-green-700 border-green-200',
        'In Transit': 'bg-blue-100 text-blue-700 border-blue-200',
        'Active': 'bg-sunrise-light-peach text-sunrise-orange border-sunrise-orange/20',
        'Damaged': 'bg-red-100 text-red-700 border-red-200',
    };

    const checkpointColors = {
        'Delivered': 'bg-green-500',
        'In Transit': 'bg-blue-500',
        'Warehouse': 'bg-sunrise-pink',
        'Quality Check': 'bg-sunrise-gold',
        'Manufacturing': 'bg-sunrise-orange',
    };

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-6">
                        {/* Page Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Plywood Management</h1>
                                <p className="text-gray-500 mt-1">Manage and track your entire plywood inventory</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="inline-flex items-center gap-2 bg-sunrise-gradient text-white px-6 py-3 rounded-xl font-bold shadow-sunrise hover:shadow-sunrise-lg transform hover:-translate-y-0.5 transition-smooth"
                            >
                                <Plus className="w-5 h-5" />
                                Add New Plywood
                            </button>
                        </div>

                        {/* Filter Section */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-4">
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="relative flex-1 min-w-[300px]">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search by ID, Category or Dealer..."
                                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-sunrise-orange focus:border-sunrise-orange outline-none transition-smooth"
                                    />
                                </div>
                                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg p-1">
                                    {['All', 'manufacturing', 'warehouse', 'transit', 'delivered'].map((f) => (
                                        <button
                                            key={f}
                                            onClick={() => setFilter(f)}
                                            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-smooth capitalize ${filter === f
                                                ? 'bg-white text-sunrise-orange shadow-sm'
                                                : 'text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                                <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-smooth">
                                    <Filter className="w-4 h-4" />
                                    More Filters
                                </button>
                            </div>
                        </div>

                        {/* Data Table */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <span className="text-sm text-gray-500 font-medium">Showing <span className="text-gray-900 font-bold">250</span> results</span>
                                <button className="text-sunrise-orange text-sm font-bold flex items-center gap-1 hover:underline">
                                    <Download className="w-4 h-4" />
                                    Export CSV
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">QR Code</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Plywood ID</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Current Checkpoint</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Assigned Dealer</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {plywoodData.map((item, index) => (
                                            <tr key={index} className="hover:bg-sunrise-cream/30 transition-smooth group">
                                                <td className="px-6 py-4">
                                                    <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center border border-gray-200 group-hover:border-sunrise-orange/30 transition-smooth">
                                                        <QrCode className="w-6 h-6 text-gray-400 group-hover:text-sunrise-orange" />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Link href={`/plywood/${item.id}`} className="text-sm font-bold text-sunrise-coral hover:underline">
                                                        {item.id}
                                                    </Link>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="text-sm text-gray-700">{item.category}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`w-2 h-2 rounded-full ${(checkpointColors as any)[item.checkpoint] || 'bg-gray-400'}`} />
                                                        <span className="text-sm font-medium text-gray-900">{item.checkpoint}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="text-sm text-gray-600">{item.dealer}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold border ${(statusColors as any)[item.status]}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="inline-flex items-center gap-1">
                                                        <button className="p-2 text-gray-400 hover:text-sunrise-orange hover:bg-sunrise-cream rounded-lg transition-smooth" title="View Journey">
                                                            <Eye className="w-4 h-4" />
                                                        </button>
                                                        <button className="p-2 text-gray-400 hover:text-sunrise-orange hover:bg-sunrise-cream rounded-lg transition-smooth" title="Download QR">
                                                            <Download className="w-4 h-4" />
                                                        </button>
                                                        <div className="relative group/menu">
                                                            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-smooth">
                                                                <MoreVertical className="w-4 h-4" />
                                                            </button>
                                                            {/* Simple dropdown mock */}
                                                            <div className="absolute right-0 top-full mt-1 w-40 bg-white shadow-lg border border-gray-100 rounded-lg py-1 z-10 invisible group-hover/menu:visible opacity-0 group-hover/menu:opacity-100 transition-all pointer-events-none group-hover/menu:pointer-events-auto">
                                                                <button className="w-full text-left px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                                                    <Edit className="w-3.5 h-3.5" /> Edit Details
                                                                </button>
                                                                <button className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2">
                                                                    <AlertTriangle className="w-3.5 h-3.5" /> Mark Damaged
                                                                </button>
                                                                <hr className="my-1 border-gray-50" />
                                                                <button className="w-full text-left px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 flex items-center gap-2">
                                                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
                                <p className="text-xs font-medium text-gray-500">Showing <span className="text-gray-900">1 to 5</span> of 250 items</p>
                                <div className="flex items-center gap-2">
                                    <button disabled className="px-3 py-1 border border-gray-200 rounded text-xs font-bold text-gray-400 cursor-not-allowed">Previous</button>
                                    {[1, 2, 3, '...', 50].map((p, i) => (
                                        <button key={i} className={`w-8 h-8 rounded text-xs font-bold ${p === 1 ? 'bg-sunrise-orange text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                                            {p}
                                        </button>
                                    ))}
                                    <button className="px-3 py-1 border border-gray-200 rounded text-xs font-bold text-gray-700 hover:bg-gray-50">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            <AddPlywoodModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
