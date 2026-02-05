import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';
import { categories } from '../../data/insurancePlans';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'All Plans', path: '/plans' },
        { name: 'Calculators', path: '/calculators' },
        { name: 'Claims', path: '/claims' },
        { name: 'About Us', path: '/about' },
    ];

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-md py-4'}`}>
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="bg-primary p-2 rounded-lg group-hover:bg-secondary transition-colors duration-300">
                        <Shield className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xl font-bold text-primary block leading-none">LIFE</span>
                        <span className="text-xs font-semibold text-secondary block tracking-widest mt-0.5">INSURANCE</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`font-medium transition-colors hover:text-secondary ${location.pathname === link.path ? 'text-primary border-b-2 border-primary' : 'text-gray-600'}`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="relative group">
                        <button className="flex items-center space-x-1 font-medium text-gray-600 hover:text-secondary">
                            <span>Products</span>
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <div className="absolute top-full right-0 w-64 mt-2 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 p-4">
                            {categories.map((cat) => (
                                <Link
                                    key={cat.id}
                                    to={cat.path}
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md"
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link to="/login" className="btn-primary py-2 px-6">Login</Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div className={`lg:hidden absolute w-full bg-white shadow-lg transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen py-6' : 'max-h-0'}`}>
                <div className="container-custom flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="text-lg font-medium text-gray-700 hover:text-primary px-4 py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="border-t border-gray-100 pt-4 px-4">
                        <p className="text-xs uppercase font-bold text-gray-400 mb-2">Our Offerings</p>
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                to={cat.path}
                                className="block py-2 text-gray-600"
                                onClick={() => setIsOpen(false)}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                    <Link to="/login" className="btn-primary text-center mx-4" onClick={() => setIsOpen(false)}>Login</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
