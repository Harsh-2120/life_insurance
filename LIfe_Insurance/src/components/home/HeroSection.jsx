import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    return (
        <section className="relative bg-gradient-to-r from-primary to-primary-dark text-white overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl"></div>

            <div className="container-custom relative z-10 py-20 lg:py-32 flex flex-col lg:flex-row items-center">
                <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
                        <ShieldCheck className="w-5 h-5 text-secondary" />
                        <span className="text-sm font-semibold">India's Most Trusted Life Insurance</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Secure Your Family's <span className="text-secondary">Tomorrow</span>, Today.
                    </h1>
                    <p className="text-lg text-gray-100 mb-10 max-w-xl mx-auto lg:mx-0">
                        Choose from a wide range of insurance plans tailored to meet your unique life goals, from child education to peaceful retirement.
                    </p>
                    <div className="flex flex-col sm:row items-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/plans" className="btn-secondary w-full sm:w-auto px-8 py-4 flex items-center justify-center space-x-2 text-lg">
                            <span>Explore Plans</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link to="/calculators" className="bg-white text-primary px-8 py-4 rounded-md font-bold transition-all hover:bg-gray-100 w-full sm:w-auto text-center text-lg">
                            Check Premium
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 opacity-80">
                        <div>
                            <p className="text-2xl font-bold">99.4%</p>
                            <p className="text-xs uppercase tracking-wider font-semibold">Claim Settlement</p>
                        </div>
                        <div className="w-px h-10 bg-white/20"></div>
                        <div>
                            <p className="text-2xl font-bold">10M+</p>
                            <p className="text-xs uppercase tracking-wider font-semibold">Happy Customers</p>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative lg:pl-12">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl skew-y-2 border-8 border-white/10">
                        <div className="aspect-video bg-gray-200 flex items-center justify-center">
                            <img
                                src="https://media.istockphoto.com/id/1447123729/photo/family-mother-and-father-with-child-for-holiday-vacation-and-being-happy-together-outdoor.jpg?s=612x612&w=0&k=20&c=N4wrSR-hZNc8RHkTnetgFicdpATrGsnKQUpFPkuUq7s="
                                alt="Family happy together"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    {/* Floating Card */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl text-primary max-w-xs animate-fade-in hidden sm:block">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="bg-secondary/10 p-2 rounded-full">
                                <ShieldCheck className="text-secondary w-6 h-6" />
                            </div>
                            <span className="font-bold">Guaranteed Benefits</span>
                        </div>
                        <p className="text-sm text-gray-600">Our plans ensure your child's education never takes a back seat.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
