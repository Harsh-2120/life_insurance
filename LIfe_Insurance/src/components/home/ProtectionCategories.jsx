import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Palmtree, ShieldCheck, Heart, TrendingUp } from 'lucide-react';
import { categories } from '../../data/insurancePlans';

const iconMap = {
    GraduationCap,
    Palmtree,
    ShieldCheck,
    Heart,
    TrendingUp,
};

const ProtectionCategories = () => {
    return (
        <section className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Insurance Solutions</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Experience comprehensive protection designed for every stage of your life. Choose from our 5 core categories to protect what matters most.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {categories.map((cat) => {
                        const Icon = iconMap[cat.icon];
                        return (
                            <Link
                                key={cat.id}
                                to={cat.path}
                                className="group p-8 rounded-2xl border border-gray-100 bg-gray-50 text-center transition-all duration-300 hover:bg-primary hover:text-white hover:-translate-y-2 hover:shadow-xl"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl text-primary shadow-sm mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{cat.name}</h3>
                                <p className="text-sm text-gray-600 group-hover:text-gray-100 leading-relaxed">
                                    {cat.description}
                                </p>
                                <div className="mt-6 inline-flex items-center text-secondary font-bold group-hover:text-white">
                                    <span className="text-sm">Learn More</span>
                                    <TrendingUp className="w-4 h-4 ml-2" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProtectionCategories;
