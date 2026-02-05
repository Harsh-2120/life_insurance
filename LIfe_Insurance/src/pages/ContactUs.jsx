import React from 'react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import useFormValidation from '../hooks/useFormValidation';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactUs = () => {
    const initialState = { name: '', email: '', subject: '', message: '' };
    const validationRules = {
        name: { required: true },
        email: { required: true, type: 'email' },
        subject: { required: true },
        message: { required: true }
    };

    const { values, errors, handleChange, handleBlur, validate, resetForm } = useFormValidation(initialState, validationRules);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            try {
                const response = await fetch('http://localhost:8080/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values)
                });

                if (!response.ok) {
                    throw new Error('Failed to send message');
                }

                alert('Message Sent! Our representative will contact you shortly.');
                resetForm();
            } catch (error) {
                alert('Failed to send message. Please try again later.');
            }
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-20">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-primary mb-4">Get In Touch</h1>
                    <p className="text-gray-600">Have questions? We're here to help you choose the best plan for your needs.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="p-8 flex items-start space-x-6 border-l-4 border-l-primary">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">Call Us</h4>
                                <p className="text-gray-600 text-sm">Toll Free: 1800-123-4567</p>
                                <p className="text-gray-600 text-sm">Mon-Sat: 9AM - 8PM</p>
                            </div>
                        </Card>

                        <Card className="p-8 flex items-start space-x-6 border-l-4 border-l-secondary">
                            <div className="bg-secondary/10 p-3 rounded-lg text-secondary">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">Email Support</h4>
                                <p className="text-gray-600 text-sm">care@lifeinsurance.com</p>
                                <p className="text-gray-600 text-sm">claims@lifeinsurance.com</p>
                            </div>
                        </Card>

                        <Card className="p-8 flex items-start space-x-6 border-l-4 border-l-indigo-500">
                            <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">Head Office</h4>
                                <p className="text-gray-600 text-sm">Level 5, One BKC, Bandra Kurla Complex, Mumbai 400051</p>
                            </div>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <Card className="lg:col-span-2 p-10">
                        <h3 className="text-2xl font-bold mb-8 text-primary">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Your Name"
                                    name="name"
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors.name}
                                    placeholder="Enter your full name"
                                    required
                                />
                                <Input
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors.email}
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                            <Input
                                label="Subject"
                                name="subject"
                                value={values.subject}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.subject}
                                placeholder="How can we help you?"
                                required
                            />
                            <div className="space-y-1">
                                <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    value={values.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`w-full px-4 py-2 border rounded-md outline-none transition-all duration-200 focus:ring-2 focus:ring-primary/20 ${errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-primary'}`}
                                    placeholder="Tell us more about your query..."
                                ></textarea>
                                {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message}</p>}
                            </div>
                            <Button type="submit" className="w-full md:w-auto px-12 py-4" icon={Send}>
                                Send Message
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
