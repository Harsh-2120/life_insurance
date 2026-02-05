import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import useFormValidation from '../hooks/useFormValidation';

const RegisterPage = () => {
    const initialState = {
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    };

    const validationRules = {
        fullName: { required: true },
        email: { required: true, type: 'email' },
        phone: { required: true, type: 'phone' },
        password: { required: true, type: 'password' },
        confirmPassword: { required: true }
    };

    const navigate = useNavigate();
    const { values, errors, handleChange, handleBlur, validate } = useFormValidation(initialState, validationRules);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            if (values.password !== values.confirmPassword) {
                alert('Passwords do not match');
                return;
            }

            try {
                const response = await fetch('http://localhost:8080/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        fullName: values.fullName,
                        email: values.email,
                        phone: values.phone,
                        password: values.password,
                        isAdmin: false
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    alert(data.error || 'Registration failed');
                    return;
                }

                alert('Registration successful! Please login.');
                navigate('/login');
            } catch (error) {
                console.error('Registration error:', error);
                alert('Failed to register. Please try again.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed">
            <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm"></div>
            <div className="max-w-2xl w-full relative z-10">
                <Card className="p-10 shadow-2xl">
                    <div className="mb-8">
                        <Link
                            to="/login"
                            className="inline-flex items-center text-sm font-semibold text-primary hover:text-secondary transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Login
                        </Link>
                    </div>
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900">Create Your Account</h2>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <Input label="Full Name" name="fullName" value={values.fullName} onChange={handleChange} onBlur={handleBlur} error={errors.fullName} placeholder="John Doe" required />
                        <Input label="Email Address" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} placeholder="john@example.com" required />
                        <Input label="Phone Number" name="phone" value={values.phone} onChange={handleChange} onBlur={handleBlur} error={errors.phone} placeholder="9876543210" required />
                        <div></div>
                        <Input label="Password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} placeholder="••••••••" required />
                        <Input label="Confirm Password" name="confirmPassword" type="password" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} error={errors.confirmPassword} placeholder="••••••••" required />
                        <div className="md:col-span-2">
                            <label className="flex items-center space-x-3 text-sm text-gray-600 cursor-pointer">
                                <input type="checkbox" name="agreeTerms" checked={values.agreeTerms} onChange={handleChange} className="w-4 h-4 rounded text-primary" />
                                <span>I agree to the Terms & Conditions</span>
                            </label>
                        </div>
                        <div className="md:col-span-2 text-center">
                            <Button type="submit" className="w-full py-3 text-lg">Create Account</Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default RegisterPage;
