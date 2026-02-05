import React, { useState, useEffect } from 'react';
import { Info, Download, Filter, MoreVertical, Eye } from 'lucide-react';
import * as XLSX from 'xlsx';
import leadsData from '../data/leads.json';
import ViewLeadsModal from './ViewLeadsModal';

const InsuranceTable = ({ category, title }) => {
    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLead, setSelectedLead] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        // Filter data based on category
        const filtered = leadsData.leads.filter(lead => lead.type === category);
        setData(filtered);
    }, [category]);

    const filteredData = data.filter(lead =>
        lead.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleExport = () => {
        // Prepare the data for export (map keys to labels)
        const exportData = filteredData.map(item => {
            const row = {};
            columns.forEach(col => {
                row[col.label] = item[col.key];
            });
            row['Status'] = item.status;
            return row;
        });

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

        // Finalize and download
        XLSX.writeFile(workbook, `${title.replace(/\s+/g, '_')}_Leads.xlsx`);
    };

    const renderStatus = (status) => {
        const orbColor = status === 'Pending' ? 'bg-amber-400' : 'bg-emerald-400';
        const bgColor = status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700';

        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bgColor}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${orbColor} mr-1.5 animate-pulse`}></span>
                {status}
            </span>
        );
    };

    // Category specific columns mapping
    const getColumns = () => {
        switch (category) {
            case 'child-education':
                return [
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'childDob', label: "Child's DOB" },
                    { key: 'targetCollegeYear', label: 'Target College Year' },
                    { key: 'currentSavings', label: 'Current Savings (₹)' },
                ];
            case 'retirement':
                return [
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'currentAge', label: 'Current Age' },
                    { key: 'retirementAge', label: 'Retirement Age' },
                    { key: 'desiredPension', label: 'Desired Pension (₹)' },
                ];
            case 'financial-security':
                return [
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'totalLoans', label: 'Total Loans (₹)' },
                    { key: 'monthlyEmi', label: 'Monthly EMI (₹)' },
                    { key: 'existingInsurance', label: 'Existing Insurance (₹)' },
                ];
            case 'family-protection':
                return [
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'deathBenefitCover', label: 'Death Benefit Cover' },
                    { key: 'smokerStatus', label: 'Smoker Status' },
                    { key: 'lifestyleDetails', label: 'Lifestyle Details' },
                ];
            case 'wealth-creation':
                return [
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'monthlyInvestment', label: 'Monthly Investment (₹)' },
                    { key: 'riskAppetite', label: 'Risk Appetite' },
                ];
            default:
                return [];
        }
    };

    const columns = getColumns();

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative w-full md:w-72">
                    <input
                        type="text"
                        className="w-full pl-4 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:ring-1 focus:ring-blue-500 outline-none"
                        placeholder="Search customer leads..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm transition-all active:scale-95"
                    >
                        <Download className="w-4 h-4" /> Export to Excel
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50">
                            {columns.map(col => (
                                <th key={col.key} className="px-4 md:px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{col.label}</th>
                            ))}
                            <th className="px-4 md:px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-4 md:px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredData.length > 0 ? filteredData.map((row) => (
                            <tr key={row.id} className="hover:bg-slate-50/80 transition-colors group">
                                {columns.map(col => (
                                    <td key={col.key} className="px-4 md:px-6 py-4 text-[11px] md:text-sm text-slate-600 min-w-[120px] md:min-w-0">
                                        {/* Special Logic for Family Protection */}
                                        {category === 'family-protection' && col.key === 'deathBenefitCover' ? (
                                            <span className="font-bold text-emerald-600 whitespace-nowrap">{row[col.key]}</span>
                                        ) : category === 'family-protection' && col.key === 'smokerStatus' ? (
                                            <div className="flex items-center gap-2">
                                                <span className="whitespace-nowrap">{row[col.key]}</span>
                                                {row[col.key] === 'Yes' && (
                                                    <div className="relative group/tooltip">
                                                        <Info className="w-4 h-4 text-blue-500 cursor-help" />
                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:block bg-slate-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-50">
                                                            {row.lifestyleDetails}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="break-words line-clamp-2">{row[col.key]}</span>
                                        )}
                                    </td>
                                ))}
                                <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                                    {renderStatus(row.status)}
                                </td>
                                <td className="px-4 md:px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedLead(row);
                                                setIsModalOpen(true);
                                            }}
                                            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                        >
                                            <Eye className="w-3.5 h-3.5" /> View
                                        </button>
                                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={columns.length + 2} className="px-6 py-12 text-center text-slate-400 italic">
                                    No leads found for this search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                <p>Showing {filteredData.length} leads</p>
                <div className="flex gap-2">
                    <button className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
                    <button className="px-2 py-1 rounded border border-slate-200 bg-blue-50 text-blue-600">1</button>
                    <button className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
                </div>
            </div>

            <ViewLeadsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                lead={selectedLead}
            />
        </div>
    );
};

export default InsuranceTable;
