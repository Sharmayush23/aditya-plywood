'use client';

import { useState } from 'react';
import {
    Settings,
    User,
    Shield,
    Bell,
    MapPin,
    Globe,
    Database,
    Camera,
    Mail,
    Lock,
    ChevronRight,
    LogOut,
    Save,
    Plus
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';

const tabs = [
    { id: 'profile', name: 'User Profile', icon: User },
    { id: 'system', name: 'System Settings', icon: Globe },
    { id: 'users', name: 'User Management', icon: Shield },
    { id: 'checkpoints', name: 'Checkpoint Config', icon: MapPin },
    { id: 'notifications', name: 'Notifications', icon: Bell },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
                    <div className="max-w-5xl mx-auto space-y-8 pb-20">

                        {/* Page Header */}
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center text-gray-500">
                                <Settings className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black text-gray-900">Settings</h1>
                                <p className="text-gray-500 font-bold">Configure your workspace and account preferences</p>
                            </div>
                        </div>

                        {/* Tab Navigation */}
                        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black transition-smooth whitespace-nowrap ${isActive
                                                ? 'bg-sunrise-gradient text-white shadow-sunrise'
                                                : 'text-gray-500 hover:bg-gray-50'
                                            }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {tab.name}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Content Area */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            {/* Profile Overview (Always visible metadata or just dynamic content) */}
                            <div className="md:col-span-1 space-y-6">
                                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm text-center">
                                    <div className="relative inline-block mx-auto">
                                        <div className="w-32 h-32 rounded-full border-4 border-sunrise-cream bg-gray-100 overflow-hidden shadow-inner">
                                            <img
                                                src="https://ui-avatars.com/api/?name=Aditya+Kumar&background=FF8E53&color=fff&size=200"
                                                alt="Avatar"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <button className="absolute bottom-1 right-1 p-2 bg-sunrise-orange text-white rounded-full shadow-lg border-2 border-white hover:scale-110 transition-smooth">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="mt-4">
                                        <h3 className="text-xl font-black text-gray-900">Aditya Kumar</h3>
                                        <p className="text-xs font-bold text-sunrise-orange uppercase tracking-widest mt-1">Chief Executive Officer</p>
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-gray-50 space-y-4">
                                        <div className="flex items-center justify-between text-left">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Employee ID</span>
                                            <span className="text-xs font-bold text-gray-700">ADM-001</span>
                                        </div>
                                        <div className="flex items-center justify-between text-left">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Joined Date</span>
                                            <span className="text-xs font-bold text-gray-700">Jan 2024</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-sunrise-deep-purple to-sunrise-dark-navy p-6 rounded-[2rem] shadow-sunrise text-white">
                                    <h4 className="text-sm font-black mb-4 flex items-center gap-2">
                                        <Database className="w-4 h-4 text-sunrise-pink" />
                                        Storage Usage
                                    </h4>
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-xs font-bold">
                                            <span>Data Backup</span>
                                            <span>85% Full</span>
                                        </div>
                                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-sunrise-pink w-[85%]" />
                                        </div>
                                        <p className="text-[10px] font-bold opacity-60">Auto-backup scheduled every 24 hours.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Dynamic Tab Content */}
                            <div className="md:col-span-2 space-y-8">
                                {activeTab === 'profile' && (
                                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm animate-in fade-in slide-in-from-right-4">
                                        <h3 className="text-2xl font-black text-gray-900 mb-8">Personal Information</h3>
                                        <form className="space-y-6">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                                                    <div className="relative">
                                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                        <input type="text" defaultValue="Aditya Kumar" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 focus:ring-2 focus:ring-sunrise-orange outline-none" />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                                                    <div className="relative">
                                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                        <input type="email" defaultValue="aditya@plywood.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 focus:ring-2 focus:ring-sunrise-orange outline-none" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                    <input type="password" placeholder="••••••••••••" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 focus:ring-2 focus:ring-sunrise-orange outline-none" />
                                                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-sunrise-orange hover:underline">CHANGE</button>
                                                </div>
                                            </div>
                                            <div className="pt-6 flex justify-end gap-4">
                                                <button type="button" className="px-8 py-3 bg-gray-100 text-gray-500 rounded-xl font-black text-sm hover:bg-gray-200 transition-smooth">CANCEL</button>
                                                <button type="submit" className="px-8 py-3 bg-sunrise-gradient text-white rounded-xl font-black text-sm shadow-sunrise hover:shadow-sunrise-lg transition-smooth flex items-center gap-2">
                                                    <Save className="w-4 h-4" /> SAVE CHANGES
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                )}

                                {activeTab === 'users' && (
                                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm animate-in fade-in slide-in-from-right-4">
                                        <div className="flex items-center justify-between mb-8">
                                            <h3 className="text-2xl font-black text-gray-900">User Management</h3>
                                            <button className="flex items-center gap-2 text-[10px] font-black text-sunrise-orange bg-sunrise-cream/50 px-4 py-2 rounded-xl border border-sunrise-orange/10 hover:bg-sunrise-cream transition-smooth">
                                                <Plus className="w-3.5 h-3.5" /> INVITE MEMBER
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            {[
                                                { name: 'Ramesh Kumar', role: 'Staff (Scanning)', status: 'Active', email: 'ramesh@plywood.com' },
                                                { name: 'Suresh Sharma', role: 'Staff (QC)', status: 'Active', email: 'suresh@plywood.com' },
                                                { name: 'Mukesh Singh', role: 'Staff (Warehouse)', status: 'Away', email: 'mukesh@plywood.com' },
                                            ].map((user, i) => (
                                                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100/50 hover:bg-white transition-smooth group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-sunrise-orange border border-gray-100 shadow-sm">
                                                            {user.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-black text-gray-800">{user.name}</p>
                                                            <p className="text-[10px] font-bold text-gray-400">{user.email}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-6">
                                                        <div className="text-right">
                                                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{user.role}</p>
                                                            <span className={`text-[10px] font-black ${user.status === 'Active' ? 'text-green-500' : 'text-orange-500'}`}>● {user.status}</span>
                                                        </div>
                                                        <button className="p-2 text-gray-300 hover:text-gray-500 rounded-lg group-hover:bg-gray-100 transition-smooth">
                                                            <ChevronRight className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Notifications, System, Checkpoints tabs would go here */}
                                {activeTab !== 'profile' && activeTab !== 'users' && (
                                    <div className="bg-white p-20 rounded-[2rem] border border-gray-100 shadow-sm text-center">
                                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Settings className="w-10 h-10 text-gray-300 animate-spin-slow" />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900">Module Under Configuration</h3>
                                        <p className="text-gray-400 font-bold mt-2 max-w-xs mx-auto">This section of the system settings is currently being optimized for your workflow.</p>
                                        <button onClick={() => setActiveTab('profile')} className="mt-8 text-sm font-black text-sunrise-orange hover:underline">
                                            Go Back to Profile
                                        </button>
                                    </div>
                                )}
                            </div>

                        </div>

                        {/* Logout Footer Indicator */}
                        <div className="flex items-center justify-center pt-10">
                            <button className="flex items-center gap-2 text-xs font-black text-red-400 hover:text-red-500 hover:underline transition-smooth">
                                <LogOut className="w-4 h-4" /> TERMINATE CURRENT SESSION
                            </button>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}
