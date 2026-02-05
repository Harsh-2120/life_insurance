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

const FinancialSecurity = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const categoryData = categories.find(c => c.id === 'financial-security');
    const relevantPlans = insurancePlans.filter(p => p.category === 'Financial Security');

    return (
        <div>
            <CategoryHero
                title={categoryData.name}
                description={categoryData.fullDesc}
                benefits={categoryData.benefits}
                image="https://thedatascientist.com/wp-content/uploads/2024/03/security.png"
                colorClasses="bg-indigo-900"
            />

            <div className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">Our Financial Security Plans</h2>
                        <p className="text-gray-600">Choose from {relevantPlans.length} plans designed for your milestones.</p>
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
                                                <CheckCircle2 className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase font-bold">Premium Starts At</p>
                                            <p className="text-lg font-bold text-primary">{formatCurrency(plan.premium)}/mo*</p>
                                        </div>
                                        <Button variant="primary" onClick={() => setSelectedPlan(plan)}>Apply Now</Button>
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

            <div className="py-20 bg-indigo-900 text-white mt-12">
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Build a secure financial fortress</h2>
                        <p className="text-white/70 text-lg">Our wealth managers are here to guide your investment journey.</p>
                    </div>
                    <Link to="/contact">
                        <Button variant="secondary" className="px-12 py-4 text-indigo-900 font-bold bg-white hover:bg-gray-100 hover:scale-105 transition-transform border-none">Request a Call</Button>
                    </Link>
                </div>
            </div>

            <FeaturedPlans />
        </div>
    );
};

export default FinancialSecurity;

