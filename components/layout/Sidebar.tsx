'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Package,
    MapPin,
    Users,
    User,
    Grid3x3,
    BarChart3,
    Settings,
    LogOut,
    ChevronLeft,
} from 'lucide-react';
import { useState } from 'react';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Plywood Management', href: '/plywood', icon: Package },
    { name: 'Scan Center', href: '/scan', icon: MapPin },
    { name: 'Dealers', href: '/dealers', icon: Users },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside
            className={`fixed left-0 top-0 h-full bg-gradient-to-b from-sunrise-deep-purple via-sunrise-dark-navy to-sunrise-midnight text-white transition-all duration-300 z-50 ${isCollapsed ? 'w-20' : 'w-64'
                }`}
        >
            {/* Logo Section */}
            <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                    {!isCollapsed && (
                        <div>
                            <h1 className="text-xl font-bold text-sunrise-gradient-gold">
                                ADITYA PLYWOOD
                            </h1>
                            <p className="text-xs text-white/60 mt-1">Management System</p>
                        </div>
                    )}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-lg hover:bg-white/10 transition-smooth"
                        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <ChevronLeft
                            className={`w-5 h-5 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''
                                }`}
                        />
                    </button>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-4 space-y-2">
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth group relative overflow-hidden ${isActive
                                ? 'bg-sunrise-gradient text-white shadow-sunrise'
                                : 'text-white/70 hover:text-white hover:bg-white/10'
                                }`}
                            title={isCollapsed ? item.name : undefined}
                        >
                            {/* Active indicator */}
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-sunrise-yellow" />
                            )}

                            <Icon className="w-5 h-5 flex-shrink-0" />

                            {!isCollapsed && (
                                <span className="font-medium text-sm">{item.name}</span>
                            )}

                            {/* Tooltip for collapsed state */}
                            {isCollapsed && (
                                <div className="absolute left-full ml-2 px-3 py-2 bg-sunrise-dark-navy rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                    <span className="text-sm font-medium">{item.name}</span>
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4  border-t border-white/10">
                <button
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth w-full text-white/70 hover:text-white hover:bg-red-500/20 group ${isCollapsed ? 'justify-center' : ''
                        }`}
                    title={isCollapsed ? 'Logout' : undefined}
                >
                    <LogOut className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span className="font-medium text-sm">Logout</span>}
                </button>
            </div>
        </aside>
    );
}
