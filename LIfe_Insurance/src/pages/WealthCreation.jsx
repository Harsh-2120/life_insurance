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

const WealthCreation = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const categoryData = categories.find(c => c.id === 'wealth-creation');
    const relevantPlans = insurancePlans.filter(p => p.category === 'Wealth Creation');

    return (
        <div>
            <CategoryHero
                title={categoryData.name}
                description={categoryData.fullDesc}
                benefits={categoryData.benefits}
                image="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=1000"
                colorClasses="bg-emerald-900"
            />

            <div className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">Our Wealth Creation Solutions</h2>
                        <p className="text-gray-600">Maximize your investment potential with market-linked insurance plans.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {relevantPlans.map(plan => (
                            <Card key={plan.id} className="flex flex-col h-full border-t-4 border-t-emerald-600 overflow-hidden group">
                                <div className="h-48 bg-gray-200 overflow-hidden">
                                    <img
                                        src={plan.image}
                                        alt={plan.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-8 flex flex-col h-full">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xl font-bold text-primary">{plan.name}</h3>
                                        <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-black uppercase">Market Linked</span>
                                    </div>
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
                                            <p className="text-xs text-gray-400 font-bold">Invest From</p>
                                            <p className="text-lg font-bold text-emerald-700">{formatCurrency(plan.premium)}/mo*</p>
                                        </div>
                                        <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => setSelectedPlan(plan)}>Invest Now</Button>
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

            <div className="py-20 bg-emerald-900 text-white mt-12">
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Ready to grow your wealth?</h2>
                        <p className="text-white/70 text-lg">Talk to our investment experts to build your customized portfolio.</p>
                    </div>
                    <Link to="/contact">
                        <Button variant="secondary" className="px-12 py-4 text-emerald-900 font-bold bg-white hover:bg-gray-100 hover:scale-105 transition-transform border-none">Request a Call</Button>
                    </Link>
                </div>
            </div>

            <FeaturedPlans />
        </div>
    );
};

export default WealthCreation;
