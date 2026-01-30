'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [role, setRole] = useState<'admin' | 'factory' | 'dealer'>('admin');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // For now, just redirect to dashboard
        router.push('/dashboard');
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
            {/* Animated Sunrise Gradient Background */}
            <div className="absolute inset-0 bg-sunrise-full animate-gradient-shift" />

            {/* Overlay Pattern */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md">
                {/* Logo & Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold mb-2 text-white drop-shadow-lg">
                        ADITYA PLYWOOD
                    </h1>
                    <p className="text-white/90 text-lg font-medium">
                        Smart Plywood Management System
                    </p>
                </div>

                {/* Login Form Card */}
                <div className="glass-dark rounded-2xl p-8 shadow-sunrise-lg">
                    <h2 className="text-2xl font-bold text-white mb-6">Login</h2>

                    {/* Role Selection */}
                    <div className="flex gap-2 mb-6">
                        {(['admin', 'factory', 'dealer'] as const).map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRole(r)}
                                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-smooth capitalize ${role === r
                                        ? 'bg-sunrise-gradient text-white shadow-sunrise'
                                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                                    }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email/Username Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                                Email / Username
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    id="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-sunrise-coral focus:border-transparent transition-smooth"
                                    placeholder="Enter your email or username"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-sunrise-coral focus:border-transparent transition-smooth"
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="text-right">
                            <button
                                type="button"
                                className="text-sm text-sunrise-yellow hover:text-sunrise-amber transition-smooth"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full bg-sunrise-gradient text-white font-semibold py-3.5 rounded-lg shadow-sunrise hover:shadow-sunrise-lg hover:-translate-y-0.5 transition-smooth"
                        >
                            Login
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="mt-6 text-center text-sm text-white/50">
                        Powered by <span className="text-white/70 font-medium">Aditya Plywood</span>
                    </p>
                </div>

                {/* Illustration Hint */}
                <div className="mt-6 text-center text-white/70 text-sm">
                    🌅 Secure Access to Your Plywood Universe
                </div>
            </div>

            {/* CSS for gradient animation */}
            <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
      `}</style>
        </div>
    );
}
