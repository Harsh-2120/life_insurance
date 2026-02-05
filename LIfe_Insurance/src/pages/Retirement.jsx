import React, { useState } from 'react';
import CategoryHero from '../components/plans/CategoryHero';
import FeaturedPlans from '../components/home/FeaturedPlans';
import { insurancePlans, categories } from '../data/insurancePlans';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import ApplyNowModal from '../components/plans/ApplyNowModal';
import { AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Retirement = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const categoryData = categories.find(c => c.id === 'retirement');
    const relevantPlans = insurancePlans.filter(p => p.category === 'Carefree Retirement');

    return (
        <div>
            <CategoryHero
                title={categoryData.name}
                description={categoryData.fullDesc}
                benefits={categoryData.benefits}
                image="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000"
                colorClasses="bg-emerald-700"
            />

            <div className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">Pension & Retirement Solutions</h2>
                        <p className="text-gray-600">Ensure a steady income for life with our highly rated pension plans.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {relevantPlans.map(plan => (
                            <Card key={plan.id} className="flex flex-col h-full ring-1 ring-gray-100 overflow-hidden group">
                                <div className="h-48 bg-gray-200 overflow-hidden">
                                    <img
                                        src={plan.image}
                                        alt={plan.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-8 flex flex-col h-full">
                                    <h3 className="text-xl font-bold mb-2 text-primary">{plan.name}</h3>
                                    <p className="text-gray-600 text-sm mb-6 flex-grow">{plan.description}</p>

                                    <ul className="space-y-3 mb-8">
                                        {plan.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-center text-sm text-gray-700">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-2 flex-shrink-0" />
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">Invest From</p>
                                            <p className="text-lg font-bold text-emerald-700">{formatCurrency(plan.premium)}/mo*</p>
                                        </div>
                                        <div className="flex space-x-2">
                                            <Link to={`/plans/${plan.id}`}>
                                                <Button variant="outline" className="px-4">Details</Button>
                                            </Link>
                                            <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => setSelectedPlan(plan)}>Invest</Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {selectedPlan && (
                    <ApplyNowModal
                        plan={selectedPlan}
                        onClose={() => setSelectedPlan(null)}
                    />
                )}
            </AnimatePresence>

            <div className="section-padding bg-white">
                <div className="container-custom">
                    <h2 className="text-3xl font-bold text-center mb-12">The Power of Retirement Planning</h2>
                    <div className="max-w-4xl mx-auto space-y-6">
                        <p className="text-gray-600 text-center text-lg italic">Retirement is the beginning of a second innings. Our Carefree Retirement plans are designed to help you maintain your financial independence and enjoy your golden years without any worries.</p>
                        <div className="bg-emerald-50 p-10 rounded-3xl border-l-8 border-l-emerald-600 shadow-lg">
                            <p className="font-bold text-emerald-900 text-xl mb-4">"Planning for retirement is not about how much you earn, but how much you save and where you invest. Start early to benefit from the power of compounding."</p>
                            <p className="text-emerald-700 font-semibold">— Senior Financial Advisor, Life Insurance Co.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-20 bg-emerald-700 text-white mt-12">
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Need help planning your golden years?</h2>
                        <p className="text-white/70 text-lg">Speak with our retirement specialists for a personalized consultation.</p>
                    </div>
                    <Link to="/contact">
                        <Button variant="secondary" className="px-12 py-4 text-emerald-700 font-bold bg-white hover:bg-gray-100 hover:scale-105 transition-transform border-none">Request a Call</Button>
                    </Link>
                </div>
            </div>

            <FeaturedPlans />
        </div>
    );
};

export default Retirement;
