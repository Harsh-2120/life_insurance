import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Check, ShieldCheck } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';

const steps = [
    'Personal Details',
    'Family Details',
    'Verification'
];

const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const today = new Date().toISOString().split('T')[0];

const incomeOptions = [
    '< 2.5 Lacs', '2.5 Lacs - 5 Lacs', '5 Lacs - 7 Lacs', '7 Lacs - 10 Lacs', '> 10 Lacs'
];

const PersonalDetailsStep = React.memo(({ formData, setFormData, today }) => (
    <motion.div
        key="step0"
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -20, opacity: 0 }}
        className="space-y-6"
    >
        <div>
            <label className="block text-sm font-bold text-gray-700 mb-4 text-center">Your Current Annual Income</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {incomeOptions.map(option => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, annualIncome: option }))}
                        className={`px-4 py-3 rounded-xl border-2 transition-colors text-sm font-semibold ${formData.annualIncome === option
                            ? 'border-secondary bg-secondary/5 text-secondary shadow-md'
                            : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-gray-200'
                            }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
            <p className="text-[11px] text-gray-400 mt-4 italic text-center">
                Supporting Documents for Indicated Annual Income will be mandatory at later stage
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <Input
                label="Date of Birth"
                type="date"
                name="dob"
                value={formData.dob}
                onChange={(e) => setFormData(prev => ({ ...prev, dob: e.target.value }))}
                max={today}
                required
            />
            <div className="bg-primary/5 p-4 rounded-xl flex items-center justify-between border border-primary/10">
                <span className="text-sm font-bold text-primary">Your Age</span>
                <span className="text-2xl font-black text-secondary">
                    {formData.dob ? Math.floor((new Date() - new Date(formData.dob)) / (1000 * 60 * 60 * 24 * 365.25)) : '--'}
                </span>
            </div>
        </div>
    </motion.div>
));

const FamilyDetailsStep = React.memo(({ formData, setFormData, plan, today }) => {
    const handleChange = useCallback((e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    }, [setFormData]);

    return (
        <motion.div
            key="step1"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-6"
        >
            {plan.category === 'Child Education' && (
                <>
                    <div className="flex flex-col items-center">
                        <label className="text-sm font-bold text-gray-700 mb-3">Your Relation with child</label>
                        <div className="flex bg-gray-100 p-1 rounded-xl">
                            {['Father', 'Mother'].map(rel => (
                                <button
                                    key={rel}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, relationWithChild: rel }))}
                                    className={`px-8 py-2 rounded-lg text-sm font-bold transition-colors ${formData.relationWithChild === rel ? 'bg-white shadow-sm text-primary' : 'text-gray-400'
                                        }`}
                                >
                                    {rel}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Child's First Name" name="childFirstName" value={formData.childFirstName} onChange={handleChange} placeholder="As per Govt ID" required />
                        <Input label="Child's Last Name" name="childLastName" value={formData.childLastName} onChange={handleChange} placeholder="As per Govt ID" required />
                        <Input label="Child's Date of Birth" type="date" name="childDob" value={formData.childDob} onChange={handleChange} max={today} required />
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Child's Gender</label>
                            <div className="flex space-x-2">
                                {['Male', 'Female', 'Other'].map(g => (
                                    <button
                                        key={g}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, childGender: g }))}
                                        className={`flex-1 py-2 text-sm font-bold rounded-lg border-2 transition-colors ${formData.childGender === g ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-100 text-gray-400'
                                            }`}
                                    >
                                        {g}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
                <Input label="Your First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="As per Govt ID" required />
                <Input label="Your Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="As per Govt ID" required />
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Gender</label>
                    <div className="flex space-x-2">
                        {['Male', 'Female', 'Third Gender'].map(g => (
                            <button
                                key={g}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, gender: g }))}
                                className={`flex-1 py-2 text-xs font-bold rounded-lg border-2 transition-colors ${formData.gender === g ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-100 text-gray-400 font-semibold'
                                    }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>
                <Input label="Mobile Number" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="+91 9876543210" required />
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Are you NRI/PIO/OCI?</label>
                    <div className="flex space-x-2">
                        {['Yes', 'No'].map(v => (
                            <button
                                key={v}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, isNri: v }))}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg border-2 transition-colors ${formData.isNri === v ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-100 text-gray-400'
                                    }`}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
});

const VerificationStep = React.memo(({ formData, setFormData }) => {
    const handleChange = useCallback((e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    }, [setFormData]);

    return (
        <motion.div
            key="step2"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-6"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">State</label>
                    <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-md border-gray-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        required
                    >
                        <option value="">Select State</option>
                        {indianStates.map(state => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Staff Benefit Applicable?</label>
                    <div className="flex space-x-2">
                        {['Yes', 'No'].map(v => (
                            <button
                                key={v}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, isStaff: v }))}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg border-2 transition-colors ${formData.isStaff === v ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-100 text-gray-400'
                                    }`}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl">
                <label className="flex items-start space-x-4 cursor-pointer group">
                    <input
                        type="checkbox"
                        name="acceptedTerms"
                        checked={formData.acceptedTerms}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                        required
                    />
                    <span className="text-[11px] text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
                        I accept SBI Life's Privacy policy and by submitting my contact details here, I override my NCPR registration and authorise SBl Life and its authorised representatives to contact me and send information/communication relating to this proposal/or the resulting policy through SMS /Email /Phone /Letter /WhatsApp /any other electronic mode of communication to my registered email id/mobile number.
                    </span>
                </label>
            </div>

            <div className="bg-secondary/10 p-6 rounded-2xl flex items-center space-x-4 border border-secondary/20">
                <ShieldCheck className="w-10 h-10 text-secondary flex-shrink-0" />
                <p className="text-xs text-secondary-dark font-medium">Your data is secured with bank-grade 256-bit encryption. We never share your details with third parties.</p>
            </div>
        </motion.div>
    );
});

const ApplyNowModal = ({ plan, onClose }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        annualIncome: '',
        dob: '',
        relationWithChild: 'Father',
        childDob: '',
        childFirstName: '',
        childLastName: '',
        childGender: 'Male',
        firstName: '',
        lastName: '',
        gender: 'Male',
        mobile: '',
        isNri: 'No',
        isStaff: 'No',
        state: '',
        acceptedTerms: false
    });

    const nextStep = useCallback(() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1)), []);
    const prevStep = useCallback(() => setCurrentStep(prev => Math.max(prev - 1, 0)), []);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Application Submitted:', formData);
        alert('Thank you! Your application for ' + plan.name + ' has been submitted. Our advisor will call you shortly.');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />

            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
                <div className="bg-primary p-6 text-white flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold">Applying for: {plan.name}</h3>
                        <p className="text-sm opacity-80">Let's move ahead with your details</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="bg-gray-100 h-1.5 w-full flex">
                    {steps.map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-full transition-all duration-500 ${idx <= currentStep ? 'bg-secondary' : 'bg-gray-200'}`}
                            style={{ width: `${100 / steps.length}%` }}
                        />
                    ))}
                </div>

                <div className="p-8 overflow-y-auto flex-grow">
                    <form id="apply-form" onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {currentStep === 0 && (
                                <PersonalDetailsStep
                                    formData={formData}
                                    setFormData={setFormData}
                                    today={today}
                                />
                            )}
                            {currentStep === 1 && (
                                <FamilyDetailsStep
                                    formData={formData}
                                    setFormData={setFormData}
                                    plan={plan}
                                    today={today}
                                />
                            )}
                            {currentStep === 2 && (
                                <VerificationStep
                                    formData={formData}
                                    setFormData={setFormData}
                                />
                            )}
                        </AnimatePresence>
                    </form>
                </div>

                <div className="p-6 border-t border-gray-100 flex justify-between bg-gray-50">
                    <Button
                        variant="outline"
                        onClick={currentStep === 0 ? onClose : prevStep}
                        className="px-8"
                    >
                        {currentStep === 0 ? 'Cancel' : 'Back'}
                    </Button>

                    {currentStep < steps.length - 1 ? (
                        <Button
                            onClick={nextStep}
                            className="px-12"
                            disabled={currentStep === 0 && !formData.annualIncome}
                        >
                            Continue <ChevronRight className="ml-2 w-5 h-5" />
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            form="apply-form"
                            className="px-12"
                            disabled={!formData.acceptedTerms}
                        >
                            Submit Application <Check className="ml-2 w-5 h-5" />
                        </Button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ApplyNowModal;

