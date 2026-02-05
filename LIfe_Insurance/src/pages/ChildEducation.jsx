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

const ChildEducation = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const categoryData = categories.find(c => c.id === 'child-education');
    const relevantPlans = insurancePlans.filter(p => p.category === 'Child Education');

    return (
        <div>
            <CategoryHero
                title={categoryData.name}
                description={categoryData.fullDesc}
                benefits={categoryData.benefits}
                image="https://digitallearning.eletsonline.com/wp-content/uploads/2019/12/Why-School-education-crucial-for-child-development.jpg"
                colorClasses="bg-indigo-700"
            />

            <div className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">Plans for Your Child's Bright Future</h2>
                        <p className="text-gray-600">Choose from our top-rated education savings and protection plans.</p>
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
                                            <p className="text-xs text-gray-400 uppercase font-bold">Premium</p>
                                            <p className="text-lg font-bold text-primary">{formatCurrency(plan.premium)}/mo*</p>
                                        </div>
                                        <div className="flex space-x-2">
                                            <Link to={`/plans/${plan.id}`}>
                                                <Button variant="outline" className="px-4">Info</Button>
                                            </Link>
                                            <Button variant="primary" onClick={() => setSelectedPlan(plan)}>Apply</Button>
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
                    <h2 className="text-3xl font-bold text-center mb-12">Why Choose Child Insurance?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-sm">
                        <div className="p-10 border border-gray-100 rounded-3xl shadow-premium">
                            <h4 className="font-bold text-xl mb-4 text-indigo-700 underline decoration-secondary decoration-4 underline-offset-8">Beat Inflation</h4>
                            <p className="text-gray-600 leading-relaxed">Education inflation is at 10-12%. Our market-linked and guaranteed plans help you build a corpus that keeps up with future costs easily.</p>
                        </div>
                        <div className="p-10 border border-secondary/20 bg-secondary/5 rounded-3xl shadow-premium lg:-translate-y-4">
                            <h4 className="font-bold text-xl mb-4 text-indigo-700 underline decoration-secondary decoration-4 underline-offset-8">Safety Net</h4>
                            <p className="text-gray-600 leading-relaxed">The payout is guaranteed even if the policyholder is not around, ensuring uninterrupted schooling and career growth for your little one.</p>
                        </div>
                        <div className="p-10 border border-gray-100 rounded-3xl shadow-premium">
                            <h4 className="font-bold text-xl mb-4 text-indigo-700 underline decoration-secondary decoration-4 underline-offset-8">Flexibility</h4>
                            <p className="text-gray-600 leading-relaxed">Choose payout milestones based on your child's career path—Graduation, PG, or even Marriage. Total control in your hands.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-20 bg-primary text-white mt-12">
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Not sure which plan is right for your child?</h2>
                        <p className="text-white/70 text-lg">Our experts can help you choose the perfect education protection plan.</p>
                    </div>
                    <Link to="/contact">
                        <Button variant="secondary" className="px-12 py-4 text-primary font-bold hover:scale-105 transition-transform">Request a Call</Button>
                    </Link>
                </div>
            </div>

            <FeaturedPlans />
        </div>
    );
};

export default ChildEducation;

