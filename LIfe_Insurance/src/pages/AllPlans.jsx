import React, { useState } from 'react';
import { insurancePlans, categories } from '../data/insurancePlans';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { CheckCircle2, Search, Filter } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import ApplyNowModal from '../components/plans/ApplyNowModal';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

const AllPlans = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPlan, setSelectedPlan] = useState(null);

    const filteredPlans = insurancePlans.filter(plan => {
        const matchesCategory = selectedCategory === 'All' || plan.category === selectedCategory;
        const matchesSearch = plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            plan.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container-custom">
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-primary mb-4">Our Insurance Plans</h1>
                    <p className="text-gray-600">Explore our wide range of insurance solutions designed to protect you and your family.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="lg:w-1/4">
                        <Card className="p-6 sticky top-24">
                            <div className="flex items-center space-x-2 font-bold mb-6 text-primary">
                                <Filter className="w-5 h-5" />
                                <span>Filters</span>
                            </div>

                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Search Plans</label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search by name..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary/20 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Categories</label>
                                <div className="space-y-2">
                                    <button
                                        onClick={() => setSelectedCategory('All')}
                                        className={`w-full text-left px-3 py-2 rounded-md transition-colors ${selectedCategory === 'All' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'}`}
                                    >
                                        All Plans
                                    </button>
                                    {categories.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.name)}
                                            className={`w-full text-left px-3 py-2 rounded-md transition-colors ${selectedCategory === cat.name ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'}`}
                                        >
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </aside>

                    {/* Plans Grid */}
                    <div className="lg:w-3/4">
                        {filteredPlans.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {filteredPlans.map(plan => (
                                    <Card key={plan.id} className="flex flex-col group overflow-hidden">
                                        <div className="h-48 bg-gray-200 overflow-hidden">
                                            <img
                                                src={plan.image}
                                                alt={plan.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-8 flex flex-col h-full">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full uppercase">
                                                    {plan.category}
                                                </span>
                                                <p className="text-primary font-bold">{formatCurrency(plan.premium)}/mo*</p>
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{plan.name}</h3>
                                            <p className="text-gray-600 text-sm mb-6 flex-grow">{plan.description}</p>

                                            <div className="space-y-3 mb-8">
                                                {plan.benefits.map((benefit, idx) => (
                                                    <div key={idx} className="flex items-center text-sm text-gray-700">
                                                        <CheckCircle2 className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                                                        <span>{benefit}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex gap-4 pt-6 border-t border-gray-100">
                                                <Button variant="primary" className="flex-1" onClick={() => setSelectedPlan(plan)}>Apply Now</Button>
                                                <Link to={`/plans/${plan.id}`} className="flex-1">
                                                    <Button variant="outline" className="w-full">Details</Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-24 bg-white rounded-xl shadow-premium">
                                <p className="text-xl text-gray-400 mb-4">No plans found matching your criteria.</p>
                                <Button variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>
                                    Clear All Filters
                                </Button>
                            </div>
                        )}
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
        </div>
    );
};

export default AllPlans;
