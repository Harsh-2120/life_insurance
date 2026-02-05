import React from 'react';
import { User, Bell, Search, Menu, Shield } from 'lucide-react';

const Navbar = ({ title, onToggleSidebar }) => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center gap-3 md:gap-4">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-lg lg:hidden"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2">
                    <div className="bg-blue-600 p-1 rounded-lg lg:hidden">
                        <Shield className="text-white w-4 h-4" />
                    </div>
                    <h2 className="text-lg md:text-xl font-bold text-slate-800 truncate max-w-[150px] md:max-w-none">{title}</h2>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
                <div className="relative hidden lg:block">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-400" />
                    </span>
                    <input
                        type="text"
                        className="block w-48 xl:w-64 pl-10 pr-3 py-1.5 border border-slate-200 rounded-full bg-slate-50 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Search leads..."
                    />
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50">
                        <Search className="w-5 h-5 lg:hidden" />
                    </button>

                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                </div>

                <div className="flex items-center gap-2 md:gap-3 pl-4 md:pl-6 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs md:text-sm font-semibold text-slate-700 leading-none">Admin User</p>
                        <p className="text-[10px] md:text-xs text-slate-500 mt-1">Super Admin</p>
                    </div>
                    <div className="w-8 h-8 md:w-9 md:h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                        <User className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
