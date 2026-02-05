import React from 'react';
import { FileText, Smartphone, Clock, Award } from 'lucide-react';
import Card from '../components/common/Card';

const ClaimsInfo = () => {
    const steps = [
        { title: 'Intimation', desc: 'Notify us about the claim via our portal, app, or toll-free number.', icon: Smartphone },
        { title: 'Documentation', desc: 'Upload required documents like death certificate, policy doc, and ID proofs.', icon: FileText },
        { title: 'Verification', desc: 'Our team verifies the details and assesses the claim within 48 hours.', icon: Clock },
        { title: 'Settlement', desc: 'Once approved, the claim amount is transferred directly to your bank account.', icon: Award },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <section className="bg-primary text-white py-20 text-center">
                <div className="container-custom">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Seamless Claim Settlement</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto">We understand that a claim is the most critical moment of truth. We are committed to making it as smooth and fast as possible.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our 4-Step Claim Process</h2>
                        <div className="flex justify-center"><div className="w-24 h-1 bg-secondary rounded-full"></div></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {steps.map((step, idx) => {
                            const Icon = step.icon;
                            return (
                                <div key={idx} className="relative text-center">
                                    <div className="inline-flex p-6 bg-white rounded-full shadow-lg text-primary mb-6 border-2 border-primary/5">
                                        <Icon className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-gray-600 text-sm">{step.desc}</p>
                                    {idx < 3 && <div className="hidden lg:block absolute top-12 left-2/3 w-full border-t-2 border-dashed border-gray-200 -z-10"></div>}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="section-padding bg-white">
                <div className="container-custom flex flex-col md:row items-center gap-12">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold mb-6 text-primary">Trust in Our Numbers</h2>
                        <p className="text-gray-600 mb-8">Our commitment to our customers is reflected in our consistent performance across claim settlements over the past decade.</p>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="p-6 bg-gray-50 rounded-xl">
                                <p className="text-3xl font-bold text-secondary">99.4%</p>
                                <p className="text-sm font-semibold uppercase text-gray-500">Claim Ratio</p>
                            </div>
                            <div className="p-6 bg-gray-50 rounded-xl">
                                <p className="text-3xl font-bold text-secondary">₹ 1,500 Cr+</p>
                                <p className="text-sm font-semibold uppercase text-gray-500">Amount Settled</p>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <Card className="p-10 border-l-8 border-l-secondary">
                            <h3 className="text-xl font-bold mb-6 italic text-gray-500">"The support I received during my claim was exceptional. The team guided me through every step during my most difficult time."</h3>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Customer" />
                                </div>
                                <div>
                                    <p className="font-bold">Mrs. Sunita Sharma</p>
                                    <p className="text-xs text-gray-400">Policyholder since 2018</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ClaimsInfo;
