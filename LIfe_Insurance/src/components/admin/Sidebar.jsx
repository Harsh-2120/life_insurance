import React, { useState } from 'react';
import {
    ChevronDown,
    ChevronUp,
    LayoutDashboard,
    Users,
    Settings,
    LogOut,
    Baby,
    Palmtree,
    Lock,
    ShieldAlert,
    TrendingUp,
    Shield,
    X
} from 'lucide-react';

const Sidebar = ({ onNavigate, onLogout, currentPage, isOpen, onClose }) => {
    const [isInsuranceOpen, setIsInsuranceOpen] = useState(true);

    const navItems = [
        { name: 'Child Education', type: 'child-education', icon: Baby },
        { name: 'Carefree Retirement', type: 'carefree-retirement', icon: Palmtree },
        { name: 'Financial Security', type: 'financial-security', icon: Lock },
        { name: 'Family Protection', type: 'family-protection', icon: ShieldAlert },
        { name: 'Wealth Creation', type: 'wealth-creation', icon: TrendingUp },
    ];

    return (
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 flex flex-col text-slate-300 shadow-xl transition-transform duration-300 ease-in-out transform lg:translate-x-0 lg:static lg:inset-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}>
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3 group px-1">
                    <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors duration-300">
                        <Shield className="text-white w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-bold text-white block leading-none tracking-tight">LIFE</span>
                        <span className="text-[10px] font-bold text-blue-400 block tracking-[0.2em] mt-0.5">ADMIN</span>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 text-slate-400 hover:text-white lg:hidden"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <button
                    onClick={() => onNavigate('Dashboard', 'dashboard')}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors group ${currentPage === 'Dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-400'
                        }`}
                >
                    <LayoutDashboard className={`w-5 h-5 ${currentPage === 'Dashboard' ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'}`} />
                    <span className="font-medium">Dashboard</span>
                </button>

                <div>
                    <button
                        onClick={() => setIsInsuranceOpen(!isInsuranceOpen)}
                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition-colors group"
                    >
                        <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                            <span className="font-medium">Life Insurance</span>
                        </div>
                        {isInsuranceOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isInsuranceOpen && (
                        <div className="mt-2 ml-4 border-l border-slate-800 pl-4 space-y-1">
                            {navItems.map((item) => (
                                <button
                                    key={item.type}
                                    onClick={() => onNavigate(item.name, item.type)}
                                    className={`w-full text-left p-2.5 rounded-md text-sm transition-all flex items-center gap-3 ${currentPage === item.name
                                        ? 'bg-blue-600/10 text-blue-400 font-semibold'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                                        }`}
                                >
                                    <item.icon className={`w-4 h-4 shrink-0 ${currentPage === item.name ? 'text-blue-400' : 'text-slate-500'}`} />
                                    <span className="truncate">{item.name}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>


            </nav>

            <div className="p-4 bg-slate-900 border-t border-slate-800">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
