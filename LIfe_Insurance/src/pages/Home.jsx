import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ProtectionCategories from '../components/home/ProtectionCategories';
import FeaturedPlans from '../components/home/FeaturedPlans';

const Home = () => {
    return (
        <div className="animate-fade-in">
            <HeroSection />
            <ProtectionCategories />
            <FeaturedPlans />
            {/* Additional sections like Statistics, Testimonials, CTA can go here */}
            <section className="section-padding bg-primary text-white text-center">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to secure your future?</h2>
                    <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">Join over 10 million families who trust us for their life insurance needs.</p>
                  
                </div>
            </section>
        </div>
    );
};

export default Home;
