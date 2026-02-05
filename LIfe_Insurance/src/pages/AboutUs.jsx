import React from 'react';
import { Shield, Target, Award, Users } from 'lucide-react';
import Card from '../components/common/Card';

const AboutUs = () => {
    return (
        <div className="bg-gray-50">
            <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-24 text-center">
                <div className="container-custom">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Securing Millions, One Life at a Time.</h1>
                    <p className="text-xl max-w-3xl mx-auto opacity-90 leading-relaxed">With over 25 years of excellence, we stand as a beacon of trust and financial security in the life insurance industry.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-6">Our Legacy of Trust</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">Founded with the mission to provide accessible life insurance to every household, we have grown to become one of the most trusted names in the industry. Our focus remains on transparency, customer-centricity, and ethical practices.</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-4xl font-bold text-secondary">25+</h4>
                                    <p className="text-sm font-semibold uppercase text-gray-500">Years of Service</p>
                                </div>
                                <div>
                                    <h4 className="text-4xl font-bold text-secondary">1,500+</h4>
                                    <p className="text-sm font-semibold uppercase text-gray-500">Branch Offices</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" alt="Office team" className="rounded-2xl shadow-2xl" />
                            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl flex items-center space-x-4">
                                <div className="bg-primary/10 p-2 rounded-full"><Award className="text-primary w-8 h-8" /></div>
                                <div>
                                    <p className="font-bold">Awarded Best Life Insurer</p>
                                    <p className="text-xs text-gray-500">2024 Financial Excellence</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">Our Core Values</h2>
                        <div className="w-24 h-1 bg-secondary mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="p-8 text-center border-t-4 border-t-primary">
                            <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Integrity</h3>
                            <p className="text-gray-600 text-sm">We believe in absolute transparency and honesty in every interaction with our policyholders.</p>
                        </Card>
                        <Card className="p-8 text-center border-t-4 border-t-secondary">
                            <Users className="w-12 h-12 text-secondary mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Empathy</h3>
                            <p className="text-gray-600 text-sm">We understand the importance of our role in your family's future and act with deep care.</p>
                        </Card>
                        <Card className="p-8 text-center border-t-4 border-t-indigo-500">
                            <Target className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Innovation</h3>
                            <p className="text-gray-600 text-sm">Constantly evolving our products to meet the changing needs of the modern Indian family.</p>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
