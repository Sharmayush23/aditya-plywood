'use client';

import { Search, Bell, User, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-IN', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    };

    return (
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
            <div className="flex items-center justify-between px-6 py-4">
                {/* Left Section - Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sunrise-gradient rounded-lg flex items-center justify-center shadow-sunrise">
                        <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900">Aditya Plywood</h1>
                        <p className="text-xs text-gray-500">Smart Management</p>
                    </div>
                </div>

                {/* Center Section - Search Bar */}
                <div className="flex-1 max-w-2xl mx-8">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search plywood, dealers, checkpoints..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sunrise-coral focus:border-transparent transition-smooth"
                        />
                    </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-4">
                    {/* Date & Time */}
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sunrise-cream to-sunrise-light-peach rounded-lg">
                        <Calendar className="w-4 h-4 text-sunrise-orange" />
                        <div className="text-right">
                            <p className="text-xs font-medium text-gray-700">{formatDate(currentTime)}</p>
                            <p className="text-xs text-gray-500">{formatTime(currentTime)}</p>
                        </div>
                    </div>

                    {/* Notification Bell */}
                    <button className="relative p-2.5 rounded-lg hover:bg-gray-100 transition-smooth group">
                        <Bell className="w-5 h-5 text-gray-600 group-hover:text-sunrise-coral transition-colors" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>

                        {/* Badge with count */}
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            3
                        </span>
                    </button>

                    {/* User Profile Dropdown */}
                    <div className="relative group">
                        <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-smooth">
                            <div className="w-9 h-9 bg-sunrise-gradient rounded-full flex items-center justify-center shadow-sunrise">
                                <User className="w-5 h-5 text-white" />
                            </div>
                            <div className="hidden lg:block text-left">
                                <p className="text-sm font-medium text-gray-900">Admin User</p>
                                <p className="text-xs text-gray-500">Administrator</p>
                            </div>
                        </button>

                        {/* Dropdown Menu (Hidden by default, shown on hover) */}
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                            <div className="p-2">
                                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-smooth">
                                    Profile
                                </button>
                                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-smooth">
                                    Settings
                                </button>
                                <hr className="my-2 border-gray-200" />
                                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-smooth">
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
