import React from 'react';
import { Link } from 'react-router-dom';
import { insurancePlans } from '../../data/insurancePlans';
import Card from '../common/Card';
import Button from '../common/Button';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const FeaturedPlans = () => {
    // Show top 3 plans on home page
    const featuredPlans = insurancePlans.slice(0, 3);

    return (
        <section className="section-padding bg-gray-50">
            <div className="container-custom">
                <div className="flex flex-col md:row md:justify-between md:items-end mb-12">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Popular Insurance Plans</h2>
                        <p className="text-gray-600">Handpicked plans to secure your financial future.</p>
                    </div>
                    <Link to="/plans" className="text-primary font-bold flex items-center hover:text-secondary transition-colors">
                        View All Plans <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredPlans.map((plan) => (
                        <Card key={plan.id} className="flex flex-col h-full">
                            <div className="h-48 bg-gray-200 overflow-hidden">
                                <img
                                    src={plan.image}
                                    alt={plan.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase">
                                        {plan.category}
                                    </span>
                                    <p className="text-gray-400 text-sm">Starts @ {formatCurrency(plan.premium)}/mo*</p>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
                                <p className="text-gray-600 text-sm mb-6 flex-grow">{plan.description}</p>

                                <ul className="space-y-3 mb-8">
                                    {plan.benefits.slice(0, 3).map((benefit, idx) => (
                                        <li key={idx} className="flex items-center text-sm text-gray-700">
                                            <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
                                    <Link to={`/plans/${plan.id}`} className="flex-1">
                                        <Button variant="outline" className="w-full py-2.5">Details</Button>
                                    </Link>
                                    <Link to="/calculators" className="flex-1">
                                        <Button variant="primary" className="w-full py-2.5">Quote</Button>
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPlans;
