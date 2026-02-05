import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryHero = ({ title, description, benefits, image, colorClasses = 'bg-primary' }) => {
    return (
        <section className={`py-16 md:py-24 text-white ${colorClasses}`}>
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>
                        <p className="text-lg opacity-90 mb-8 max-w-xl">{description}</p>

                        <div className="space-y-4 mb-10">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-center space-x-3">
                                    <div className="bg-white/20 p-1 rounded-full">
                                        <ShieldCheck className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="font-medium">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex space-x-4">
                            <Link to="/calculators" className="bg-secondary text-white px-8 py-4 rounded-md font-bold hover:bg-secondary-dark transition-all">Get a Quote</Link>
                            <button className="border-2 border-white px-8 py-4 rounded-md font-bold hover:bg-white hover:text-primary transition-all">Speak to Advisor</button>
                        </div>
                    </div>

                    <div className="lg:w-1/2">
                        <div className="rounded-2xl overflow-hidden shadow-2xl skew-y-1">
                            <img src={image} alt={title} className="w-full h-full object-cover aspect-video" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CategoryHero;
