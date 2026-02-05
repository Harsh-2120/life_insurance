import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(email, password);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 px-4 py-8">
            <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-6 md:p-8">
                <div className="flex flex-col items-center mb-6 md:mb-8 text-center">
                    <div className="p-3 bg-blue-100 rounded-full mb-3 md:mb-4">
                        <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
                    </div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900">Admin Login</h1>
                    <p className="text-slate-500 text-xs md:text-sm mt-2">Enter credentials to access the insurance portal</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                            placeholder="admin@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors shadow-lg active:scale-95"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100">
                    <p className="text-center text-xs text-slate-400">
                        &copy; 2026 Life Insurance Management System. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
