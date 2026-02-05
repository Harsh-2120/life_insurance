import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <div className="bg-white p-1.5 rounded-lg">
                                <Shield className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <span className="text-xl font-bold text-white block leading-none">LIFE</span>
                                <span className="text-xs font-semibold text-secondary block tracking-widest mt-0.5">INSURANCE</span>
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6">
                            Empowering millions with trusted life insurance solutions. We focus on securing your family's future with transparency and excellence in service.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/plans" className="hover:text-secondary transition-colors">Our Insurance Plans</Link></li>
                            <li><Link to="/calculators" className="hover:text-secondary transition-colors">Premium Calculators</Link></li>
                            <li><Link to="/claims" className="hover:text-secondary transition-colors">Claim Settlement</Link></li>
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Our Company</Link></li>
                            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Insurance Products */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Our Products</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/child-education" className="hover:text-secondary transition-colors">Child Education Plans</Link></li>
                            <li><Link to="/retirement" className="hover:text-secondary transition-colors">Retirement Solutions</Link></li>
                            <li><Link to="/financial-security" className="hover:text-secondary transition-colors">Savings Plans</Link></li>
                            <li><Link to="/family-protection" className="hover:text-secondary transition-colors">Protection Plans</Link></li>
                            <li><Link to="/wealth-creation" className="hover:text-secondary transition-colors">Investment Plans</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                                <span>Delhi, 110041</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                                <span>1800-123-4567 (Toll Free)</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                                <span>support@lifeinsurance.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center text-xs">
                    <p>© 2026 Life Insurance Company Ltd. All Rights Reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
                        <Link to="/disclaimer" className="hover:text-white">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
