import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import useFormValidation from '../hooks/useFormValidation';
import { Shield, Lock, Mail } from 'lucide-react';

const LoginPage = () => {
    const initialState = { email: '', password: '' };
    const validationRules = {
        email: { required: true, type: 'email' },
        password: { required: true }
    };

    const navigate = useNavigate();
    const { values, errors, handleChange, handleBlur, validate } = useFormValidation(initialState, validationRules);

    const [error, setError] = React.useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (validate()) {
            try {
                const response = await fetch('http://localhost:8080/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values)
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Login failed');
                }

                // Check for Admin Credentials (backend handled or mocked)
                if (data.user.role === 'admin' || values.email === 'admin@lifeinsurance.com') { // Fallback check if backend uses simple auth
                    localStorage.setItem('admin_authenticated', 'true');
                    navigate('/admin/dashboard');
                } else {
                    // Regular User Login
                    localStorage.setItem('user_token', data.token);
                    navigate('/');
                }
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed">
            <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm"></div>

            <div className="max-w-md w-full relative z-10">
                <Card className="p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-primary/10 rounded-full text-primary mb-4">
                            <Shield className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
                        <p className="mt-2 text-sm text-gray-600">Enter your credentials to access your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={errors.email}
                            placeholder="john@example.com"
                            required
                        />

                        <div className="space-y-1">
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.password}
                                placeholder="••••••••"
                                required
                            />
                            <div className="flex justify-end">
                                <Link to="/forgot-password" name="forgot" className="text-xs font-semibold text-primary hover:text-secondary">Forgot Password?</Link>
                            </div>
                        </div>

                        <Button type="submit" className="w-full py-3 text-lg">Sign In</Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-bold text-primary hover:text-secondary">Create Account</Link>
                        </p>
                    </div>
                </Card>

                <p className="mt-8 text-center text-xs text-white/60">
                    © 2026 Life Insurance Company. Secure Login Page.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
