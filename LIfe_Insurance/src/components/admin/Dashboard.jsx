import React, { useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Users, TrendingUp, ShieldAlert, Lock, Palmtree, Baby, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import leadsData from '../../data/adminLeads.json';

const Dashboard = () => {
    // Calculate counts for cards
    const stats = useMemo(() => {
        const counts = {
            'child-education': 0,
            'retirement': 0,
            'financial-security': 0,
            'family-protection': 0,
            'wealth-creation': 0
        };
        leadsData.leads.forEach(lead => {
            if (counts[lead.type] !== undefined) {
                counts[lead.type]++;
            }
        });
        return counts;
    }, []);

    const handleExportAll = () => {
        const workbook = XLSX.utils.book_new();

        // Define categories for sheets
        const categories = [
            { type: 'child-education', name: 'Child Education' },
            { type: 'retirement', name: 'Retirement' },
            { type: 'financial-security', name: 'Financial Security' },
            { type: 'family-protection', name: 'Family Protection' },
            { type: 'wealth-creation', name: 'Wealth Creation' }
        ];

        categories.forEach(cat => {
            const filtered = leadsData.leads.filter(l => l.type === cat.type);
            if (filtered.length > 0) {
                const worksheet = XLSX.utils.json_to_sheet(filtered);
                XLSX.utils.book_append_sheet(workbook, worksheet, cat.name.replace(/\s+/g, '_'));
            }
        });

        XLSX.writeFile(workbook, "All_Insurance_Leads.xlsx");
    };

    // Mock data for graphs
    const lineData = [
        { name: 'Jan', value: 400 },
        { name: 'Feb', value: 300 },
        { name: 'Mar', value: 600 },
        { name: 'Apr', value: 800 },
        { name: 'May', value: 500 },
        { name: 'Jun', value: 900 },
    ];

    const barData = [
        { name: 'Category A', value: 12 },
        { name: 'Category B', value: 19 },
        { name: 'Category C', value: 3 },
        { name: 'Category D', value: 5 },
        { name: 'Category E', value: 2 },
    ];

    const pieData = [
        { name: 'Group A', value: 400 },
        { name: 'Group B', value: 300 },
        { name: 'Group C', value: 300 },
        { name: 'Group D', value: 200 },
    ];

    const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    const cards = [
        { title: 'Child Education', count: stats['child-education'], icon: Baby, color: 'bg-blue-500', textColor: 'text-blue-500' },
        { title: 'Carefree Retirement', count: stats['retirement'], icon: Palmtree, color: 'bg-emerald-500', textColor: 'text-emerald-500' },
        { title: 'Financial Security', count: stats['financial-security'], icon: Lock, color: 'bg-amber-500', textColor: 'text-amber-500' },
        { title: 'Family Protection', count: stats['family-protection'], icon: ShieldAlert, color: 'bg-rose-500', textColor: 'text-rose-500' },
        { title: 'Wealth Creation', count: stats['wealth-creation'], icon: TrendingUp, color: 'bg-violet-500', textColor: 'text-violet-500' },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800">Operational Overview</h2>
                    <p className="text-xs md:text-sm text-slate-500 font-medium">Real-time analytical data across all insurance segments</p>
                </div>
                <button
                    onClick={handleExportAll}
                    className="flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all active:scale-95 text-xs md:text-sm font-bold border-b-4 border-blue-800 whitespace-nowrap"
                >
                    <Download className="w-4 h-4" /> Export All Leads (Excel)
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {cards.map((card, index) => (
                    <div key={index} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all hover:shadow-md hover:-translate-y-1">
                        <div className={`p-2.5 md:p-3 rounded-xl ${card.color} bg-opacity-10 shrink-0`}>
                            <card.icon className={`w-5 h-5 md:w-6 md:h-6 ${card.textColor}`} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] md:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate" title={card.title}>{card.title}</p>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900">{card.count}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Graphs Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Graph 1: Child Education - Area Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Child Education Trend</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={lineData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Graph 2: Carefree Retirement - Bar Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Retirement Savings Distribution</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Graph 3: Financial Security - Line Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Loan Coverage Analysis</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={lineData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Line type="stepAfter" dataKey="value" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Graph 4: Family Protection - Pie Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Risk Exposure Categories</h3>
                    <div className="h-64 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-col gap-2 ml-4">
                            {pieData.map((entry, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                    <span className="text-xs text-slate-600 font-medium">{entry.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Graph 5: Wealth Creation - Multi Bar Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Monthly Investment Performance</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={lineData.map(d => ({ ...d, value2: d.value * 0.7 }))}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="value2" fill="#d8b4fe" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
