'use client';

import { useState, useEffect } from 'react';
import {
    QrCode,
    Camera,
    CheckCircle2,
    ChevronRight,
    Factory,
    CheckSquare,
    Warehouse,
    Truck,
    Store,
    UserCheck,
    AlertCircle
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';

type Checkpoint = 'manufacturing' | 'qc' | 'warehouse' | 'dispatch' | 'dealer' | 'delivered';

export default function ScanPage() {
    const [isScanning, setIsScanning] = useState(true);
    const [scannedId, setScannedId] = useState<string | null>(null);
    const [selectedCheckpoint, setSelectedCheckpoint] = useState<Checkpoint | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [dealer, setDealer] = useState('');

    const handleScan = () => {
        // Mocking an ID scan
        setScannedId('PW-2024-00123');
        setIsScanning(false);
    };

    const handleConfirm = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setScannedId(null);
            setIsScanning(true);
            setSelectedCheckpoint(null);
            setDealer('');
        }, 2000);
    };

    const checkpoints = [
        { id: 'manufacturing', name: 'Manufacturing', icon: Factory },
        { id: 'qc', name: 'Quality Check', icon: CheckSquare },
        { id: 'warehouse', name: 'Warehouse', icon: Warehouse },
        { id: 'dispatch', name: 'Dispatch', icon: Truck },
        { id: 'dealer', name: 'Received at Dealer', icon: Store },
        { id: 'delivered', name: 'Delivered to Customer', icon: UserCheck },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
                    <div className="max-w-md mx-auto space-y-6">
                        {/* Header Area */}
                        <div className="flex items-center justify-between mb-2">
                            <h1 className="text-2xl font-bold text-gray-900">Scan Plywood</h1>
                            <div className="px-3 py-1 bg-sunrise-light-peach text-sunrise-orange text-xs font-bold rounded-full border border-sunrise-orange/20 shadow-sm">
                                Ramesh Kumar (Staff)
                            </div>
                        </div>

                        {/* Success Overlay */}
                        {showSuccess && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm animate-in fade-in duration-300">
                                <div className="text-center p-8 rounded-3xl bg-white shadow-sunrise-lg border border-sunrise-coral/20">
                                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                                        <CheckCircle2 className="w-12 h-12 text-green-500 animate-bounce" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Successfully Updated!</h2>
                                    <p className="text-gray-500">Plywood moved to {checkpoints.find(c => c.id === selectedCheckpoint)?.name}</p>
                                </div>
                            </div>
                        )}

                        {/* Scanner / Scanned Result Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                            {isScanning ? (
                                <div className="p-8">
                                    <div
                                        onClick={handleScan}
                                        className="relative cursor-pointer aspect-square bg-gray-900 rounded-xl flex items-center justify-center overflow-hidden group shadow-inner"
                                    >
                                        {/* Viewfinder Corners */}
                                        <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-sunrise-orange rounded-tl-lg" />
                                        <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-sunrise-orange rounded-tr-lg" />
                                        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-sunrise-orange rounded-bl-lg" />
                                        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-sunrise-orange rounded-br-lg" />

                                        {/* Scanning Line Animation */}
                                        <div className="absolute inset-x-4 h-1 bg-sunrise-orange shadow-[0_0_15px_rgba(255,142,83,0.8)] animate-[scan_2s_linear_infinite]" />

                                        <Camera className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-smooth" />

                                        <div className="absolute bottom-10 text-white/60 text-sm font-medium">
                                            Tap to simulate scan
                                        </div>
                                    </div>
                                    <p className="mt-4 text-center text-gray-500 text-sm">
                                        Position QR code within frame
                                    </p>
                                </div>
                            ) : (
                                <div className="p-6">
                                    <div className="flex items-center gap-4 p-4 bg-sunrise-soft-orange rounded-xl border border-sunrise-orange/10 mb-4">
                                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                            <QrCode className="w-10 h-10 text-sunrise-orange" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-sunrise-orange uppercase tracking-wider">Scanned Plywood</p>
                                            <h3 className="text-xl font-bold text-gray-900">{scannedId}</h3>
                                            <p className="text-sm text-gray-600">18mm Marine Grade A</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsScanning(true)}
                                        className="w-full py-2 text-sm font-medium text-gray-500 hover:text-sunrise-orange transition-smooth border border-dashed border-gray-300 rounded-lg"
                                    >
                                        Scan Different Code
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Checkpoint Selection */}
                        {!isScanning && (
                            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-sunrise-orange" />
                                    <h2 className="text-lg font-bold text-gray-900">Select Checkpoint</h2>
                                </div>

                                <div className="grid grid-cols-1 gap-3">
                                    {checkpoints.map((cp) => {
                                        const Icon = cp.icon;
                                        const isSelected = selectedCheckpoint === cp.id;
                                        return (
                                            <button
                                                key={cp.id}
                                                onClick={() => setSelectedCheckpoint(cp.id as Checkpoint)}
                                                className={`flex items-center justify-between p-4 rounded-xl border transition-smooth text-left hover-lift ${isSelected
                                                        ? 'bg-sunrise-gradient border-transparent text-white shadow-sunrise'
                                                        : 'bg-white border-gray-200 text-gray-700'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20' : 'bg-gray-100'}`}>
                                                        <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                                                    </div>
                                                    <span className="font-bold">{cp.name}</span>
                                                </div>
                                                {isSelected && <CheckCircle2 className="w-6 h-6 text-white" />}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Conditional Dealer Selection */}
                                {selectedCheckpoint === 'dispatch' && (
                                    <div className="p-4 bg-white rounded-xl border border-sunrise-orange/20 shadow-sm animate-in fade-in slide-in-from-top-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Select Dealer</label>
                                        <select
                                            value={dealer}
                                            onChange={(e) => setDealer(e.target.value)}
                                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-sunrise-orange focus:border-sunrise-orange outline-none"
                                        >
                                            <option value="">Select a dealer...</option>
                                            <option value="ABC Traders">ABC Traders</option>
                                            <option value="XYZ Distributors">XYZ Distributors</option>
                                            <option value="PQR Enterprises">PQR Enterprises</option>
                                        </select>
                                    </div>
                                )}

                                {/* Confirm Button */}
                                <div className="pt-4 pb-8">
                                    <button
                                        disabled={!selectedCheckpoint || (selectedCheckpoint === 'dispatch' && !dealer)}
                                        onClick={handleConfirm}
                                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-smooth ${!selectedCheckpoint || (selectedCheckpoint === 'dispatch' && !dealer)
                                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                                : 'bg-sunrise-gradient text-white hover:shadow-sunrise-lg active:scale-95'
                                            }`}
                                    >
                                        CONFIRM & SAVE
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                    <p className="mt-4 text-center text-xs text-gray-400 italic">
                                        Last scan: 2 minutes ago
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          50% { transform: translateY(calc(300px - 2rem)); }
          100% { transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}

// Re-using components from existing layout but adding local imports/definitions for clarity if needed.
// However, since I'm using the standard Sidebar and Navbar, it should be fine.
import { MapPin } from 'lucide-react';
