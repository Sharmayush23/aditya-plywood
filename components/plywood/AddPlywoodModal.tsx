'use client';

import { useState } from 'react';
import {
    X,
    ChevronRight,
    ChevronLeft,
    QrCode,
    Check,
    Download,
    Printer,
    Calendar,
    Layers,
    Box,
    BadgeCheck,
    Maximize,
    Factory,
    Plus
} from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export function AddPlywoodModal({ isOpen, onClose }: Props) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        orderNumber: '',
        quantity: '',
        mfgDate: new Date().toISOString().split('T')[0],
        thickness: '18mm',
        woodType: 'Marine',
        grade: 'Grade A',
        size: '8x4',
        factoryUnit: 'Unit 1',
        remarks: ''
    });

    if (!isOpen) return null;

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        nextStep(); // Go to success step
    };

    const steps = [
        { id: 1, title: 'Basic Info' },
        { id: 2, title: 'Categories' },
        { id: 3, title: 'Review' },
        { id: 4, title: 'Success' },
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-sunrise-lg overflow-hidden animate-in zoom-in-95 duration-300">

                {/* Header */}
                <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-sunrise-gradient rounded-xl flex items-center justify-center shadow-sunrise">
                            <Plus className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-gray-900">Add New Plywood</h2>
                            <div className="flex gap-2 mt-1">
                                {steps.map((s) => (
                                    <div key={s.id} className="flex items-center gap-1">
                                        <div className={`w-2 h-2 rounded-full ${step >= s.id ? 'bg-sunrise-orange' : 'bg-gray-200'}`} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-smooth">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Form Body */}
                <div className="p-8 max-h-[70vh] overflow-y-auto">
                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Box className="w-4 h-4 text-sunrise-orange" /> Order Number
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. ORD-2024-456"
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sunrise-orange focus:border-transparent outline-none transition-smooth"
                                        value={formData.orderNumber}
                                        onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Layers className="w-4 h-4 text-sunrise-orange" /> Quantity (Sheets)
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sunrise-orange focus:border-transparent outline-none transition-smooth"
                                        value={formData.quantity}
                                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-sunrise-orange" /> Manufacturing Date
                                    </label>
                                    <input
                                        type="date"
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sunrise-orange focus:border-transparent outline-none transition-smooth"
                                        value={formData.mfgDate}
                                        onChange={(e) => setFormData({ ...formData, mfgDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Factory className="w-4 h-4 text-sunrise-orange" /> Factory Unit
                                    </label>
                                    <select
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sunrise-orange focus:border-transparent outline-none transition-smooth"
                                        value={formData.factoryUnit}
                                        onChange={(e) => setFormData({ ...formData, factoryUnit: e.target.value })}
                                    >
                                        <option>Unit 1</option>
                                        <option>Unit 2</option>
                                        <option>Unit 3</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Maximize className="w-4 h-4 text-sunrise-orange" /> Thickness
                                    </label>
                                    <select
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                                        value={formData.thickness}
                                        onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
                                    >
                                        <option>6mm</option>
                                        <option>12mm</option>
                                        <option>18mm</option>
                                        <option>25mm</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Wood Type</label>
                                    <select
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                                        value={formData.woodType}
                                        onChange={(e) => setFormData({ ...formData, woodType: e.target.value })}
                                    >
                                        <option>Commercial</option>
                                        <option>Marine</option>
                                        <option>MR</option>
                                        <option>BWP</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <BadgeCheck className="w-4 h-4 text-sunrise-orange" /> Grade
                                    </label>
                                    <select
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                                        value={formData.grade}
                                        onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                                    >
                                        <option>Grade A</option>
                                        <option>Grade B</option>
                                        <option>Premium</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Size</label>
                                    <select
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                                        value={formData.size}
                                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                                    >
                                        <option>8x4</option>
                                        <option>7x4</option>
                                        <option>Custom</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Remarks (Optional)</label>
                                <textarea
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl h-24 resize-none"
                                    placeholder="Any additional notes..."
                                    value={formData.remarks}
                                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                            <div className="p-6 bg-sunrise-cream/30 rounded-2xl border border-sunrise-orange/10 border-dashed">
                                <h3 className="text-lg font-black text-sunrise-orange mb-4">Summary Review</h3>
                                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                    {Object.entries(formData).map(([key, value]) => (
                                        <div key={key}>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{key.replace(/([A-Z])/g, ' $1')}</p>
                                            <p className="text-sm font-black text-gray-800">{value || '-'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-xl border border-blue-100">
                                <QrCode className="w-6 h-6" />
                                <p className="text-xs font-bold leading-relaxed">
                                    System will automatically generate <span className="underline">{formData.quantity || 0}</span> unique QR codes for this batch.
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-500">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
                                <Check className="w-12 h-12 text-green-500" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-gray-900">Success!</h2>
                                <p className="text-gray-500 mt-2">Successfully created {formData.quantity} plywood sheets.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                                <button className="flex items-center justify-center gap-2 px-6 py-4 bg-sunrise-gradient text-white rounded-2xl font-bold shadow-sunrise hover:shadow-sunrise-lg transition-smooth">
                                    <Download className="w-5 h-5" />
                                    Download All (ZIP)
                                </button>
                                <button className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-50 transition-smooth">
                                    <Printer className="w-5 h-5" />
                                    Print QR Codes
                                </button>
                            </div>

                            <button
                                onClick={onClose}
                                className="text-sm font-bold text-sunrise-coral hover:underline mt-4"
                            >
                                Done, Back to List
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
                {step < 4 && (
                    <div className="px-8 py-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                        <button
                            disabled={step === 1}
                            onClick={prevStep}
                            className={`flex items-center gap-2 px-4 py-2 font-bold text-sm transition-smooth ${step === 1 ? 'text-gray-300' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Previous
                        </button>

                        <button
                            onClick={step === 3 ? handleSubmit : nextStep}
                            className="inline-flex items-center gap-2 bg-sunrise-gradient text-white px-8 py-3 rounded-xl font-bold shadow-sunrise hover:shadow-sunrise-lg transform hover:-translate-y-0.5 transition-smooth"
                        >
                            {step === 3 ? 'Generate & Create' : 'Next Step'}
                            {step < 3 && <ChevronRight className="w-4 h-4" />}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

import { Plus } from 'lucide-react';
