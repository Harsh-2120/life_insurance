import React from 'react';
import { X, User, Phone, MapPin, Calendar, IndianRupee, Briefcase, Info, ShieldCheck, TrendingUp } from 'lucide-react';

const ViewLeadsModal = ({ isOpen, onClose, lead }) => {
    if (!isOpen || !lead) return null;

    const isChildEducation = lead.type === 'child-education';

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex flex-col gap-1 p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors">
            <div className="flex items-center gap-2 text-slate-500">
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">{value || 'N/A'}</p>
        </div>
    );

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">Lead Details</h2>
                        <p className="text-xs text-slate-500 font-medium">Viewing details for {lead.customerName}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DetailItem icon={Info} label="Policy Name" value={lead.policyName} />
                        <DetailItem icon={IndianRupee} label="Annual Income" value={lead.annualIncome} />
                        <DetailItem icon={Calendar} label="DOB" value={lead.dob} />
                        <DetailItem icon={User} label="First Name" value={lead.firstName} />
                        <DetailItem icon={User} label="Last Name" value={lead.lastName} />
                        <DetailItem icon={Info} label="Email" value={lead.email} />
                        <DetailItem icon={Phone} label="Mobile" value={lead.mobile} />
                        <DetailItem icon={MapPin} label="State" value={lead.state} />
                        <DetailItem icon={Briefcase} label="Staff" value={lead.isStaff} />
                        <DetailItem icon={User} label="Gender" value={lead.gender} />

                        {lead.type === 'child-education' && (
                            <>
                                <DetailItem icon={User} label="Child First Name" value={lead.childFirstName} />
                                <DetailItem icon={User} label="Child Last Name" value={lead.childLastName} />
                                <DetailItem icon={Calendar} label="Child DOB" value={lead.childDob} />
                                <DetailItem icon={Info} label="Relation" value={lead.relationWithChild} />
                                <DetailItem icon={Calendar} label="Target College" value={lead.targetCollegeYear} />
                                <DetailItem icon={IndianRupee} label="Current Savings" value={lead.currentSavings} />
                            </>
                        )}

                        {lead.type === 'carefree-retirement' && (
                            <>
                                <DetailItem icon={Calendar} label="Retirement Age" value={lead.retirementAge} />
                                <DetailItem icon={IndianRupee} label="Desired Pension" value={lead.desiredPension} />
                            </>
                        )}

                        {lead.type === 'financial-security' && (
                            <>
                                <DetailItem icon={IndianRupee} label="Total Loans" value={lead.totalLoans} />
                                <DetailItem icon={IndianRupee} label="Monthly EMI" value={lead.monthlyEmi} />
                                <DetailItem icon={IndianRupee} label="Existing Insurance" value={lead.existingInsurance} />
                            </>
                        )}

                        {lead.type === 'family-protection' && (
                            <>
                                <DetailItem icon={ShieldCheck} label="Coverage" value={lead.deathBenefitCover} />
                                <DetailItem icon={Info} label="Smoker" value={lead.smokerStatus} />
                            </>
                        )}

                        {lead.type === 'wealth-creation' && (
                            <>
                                <DetailItem icon={IndianRupee} label="Monthly Invest" value={lead.monthlyInvestment} />
                                <DetailItem icon={TrendingUp} label="Risk Appetite" value={lead.riskAppetite} />
                            </>
                        )}
                    </div>

                    {/* Additional context if any */}
                    {lead.type === 'family-protection' && lead.lifestyleDetails && (
                        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                            <h3 className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <Info className="w-4 h-4" /> Lifestyle Details
                            </h3>
                            <p className="text-sm text-blue-800 font-medium">{lead.lifestyleDetails}</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50/50">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewLeadsModal;
