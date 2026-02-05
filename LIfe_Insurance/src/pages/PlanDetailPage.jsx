import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { insurancePlans } from '../data/insurancePlans';
import { ShieldCheck, ArrowLeft, CheckCircle2, FileText, Share2, Download } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { formatCurrency } from '../utils/formatters';
import ApplyNowModal from '../components/plans/ApplyNowModal';
import { AnimatePresence } from 'framer-motion';

const PlanDetailPage = () => {
    const { id } = useParams();
    const [showApplyModal, setShowApplyModal] = useState(false);

    const plan = insurancePlans.find(p => p.id === id);

    if (!plan) {
        return (
            <div className="py-24 text-center">
                <h1 className="text-3xl font-bold">Plan Not Found</h1>
                <Link to="/plans" className="text-primary mt-4 inline-block">Back to all plans</Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <section className="bg-primary pt-12 pb-24 text-white">
                <div className="container-custom">
                    <Link to="/plans" className="inline-flex items-center text-sm mb-8 opacity-80 hover:opacity-100 transition-opacity">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Plans
                    </Link>
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
                        <div className="flex-grow max-w-3xl">
                            <span className="bg-white/10 px-3 py-1 rounded text-xs font-bold uppercase mb-4 inline-block">{plan.category}</span>
                            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">{plan.name}</h1>
                            <p className="text-xl opacity-90 leading-relaxed mb-10">{plan.description}</p>
                            <div className="flex flex-wrap gap-4">
                                <Button variant="secondary" className="px-10 py-4 shadow-xl shadow-secondary/20" onClick={() => setShowApplyModal(true)}>Apply Now</Button>

                            </div>
                        </div>
                        <div className="w-full lg:w-96 space-y-6">
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 aspect-video lg:aspect-square">
                                <img src={plan.image} alt={plan.name} className="w-full h-full object-cover" />
                            </div>
                            <Card className="p-8 text-primary shadow-2xl">
                                <p className="text-sm border-b pb-4 mb-4 font-semibold opacity-60 uppercase tracking-wider">Estimated Premium</p>
                                <p className="text-4xl font-black text-secondary mb-2">{formatCurrency(plan.premium)}<span className="text-sm font-medium text-gray-400">/mo*</span></p>
                                <p className="text-[10px] text-gray-400 mb-6">*Premium varies based on age, income and term.</p>
                                <Button variant="primary" className="w-full py-4 text-lg" onClick={() => setShowApplyModal(true)}>Get Custom Quote</Button>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Details Section */}
            <section className="container-custom -mt-12 mb-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="p-10">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <ShieldCheck className="w-8 h-8 text-primary mr-3" /> Key Benefits & Features
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                {plan.benefits.map((benefit, idx) => (
                                    <div key={idx} className="flex items-start">
                                        <CheckCircle2 className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                                        <div>
                                            <p className="font-bold mb-1">{benefit}</p>
                                            <p className="text-sm text-gray-500">Comprehensive coverage and flexible payout options designed for your peace of mind.</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card className="p-10">
                            <h2 className="text-2xl font-bold mb-8">Plan Eligibility</h2>
                            <div className="space-y-4">
                                {[
                                    { label: 'Minimum Entry Age', value: '18 Years' },
                                    { label: 'Maximum Entry Age', value: '65 Years' },
                                    { label: 'Policy Term', value: '10 to 40 Years' },
                                    { label: 'Premium Payment Mode', value: 'Yearly, Half-Yearly, Monthly' }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex justify-between py-4 border-b border-gray-100 last:border-0">
                                        <span className="text-gray-600 font-medium">{item.label}</span>
                                        <span className="font-bold text-primary">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-white">
                            <h3 className="font-bold text-lg mb-4 text-primary">Need More Assistance?</h3>
                            <p className="text-sm text-gray-600 mb-6">Our dedicated advisors are here to help you choose the best plan for your family.</p>
                            <Link to="/contact">
                                <Button variant="outline" className="w-full">Request a Call</Button>
                            </Link>
                        </Card>
                        <Card className="p-6">
                            <h3 className="font-bold text-lg mb-4">Required Documents</h3>
                            <ul className="space-y-3">
                                {['Identity Proof', 'Address Proof', 'Income Proof', 'Age Proof'].map(doc => (
                                    <li key={doc} className="flex items-center text-sm text-gray-600">
                                        <FileText className="w-4 h-4 text-gray-400 mr-3" /> {doc}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {showApplyModal && (
                    <ApplyNowModal
                        plan={plan}
                        onClose={() => setShowApplyModal(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default PlanDetailPage;

