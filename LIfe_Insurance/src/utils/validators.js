export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

export const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/;
    return re.test(String(phone));
};

export const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    return password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password);
};

export const validateRequired = (value) => {
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null && value.toString().trim() !== '';
};

export const getFormErrors = (values, rules) => {
    const errors = {};
    Object.keys(rules).forEach(field => {
        const value = values[field];
        const fieldRules = rules[field];

        if (fieldRules.required && !validateRequired(value)) {
            errors[field] = fieldRules.requiredMessage || 'This field is required';
        } else if (value && fieldRules.type === 'email' && !validateEmail(value)) {
            errors[field] = 'Invalid email address';
        } else if (value && fieldRules.type === 'phone' && !validatePhone(value)) {
            errors[field] = 'Invalid phone number (10 digits)';
        } else if (value && fieldRules.type === 'password' && !validatePassword(value)) {
            errors[field] = 'Password must be at least 8 characters with upper, lower and numbers';
        } else if (fieldRules.min && value < fieldRules.min) {
            errors[field] = `Value must be at least ${fieldRules.min}`;
        }
    });
    return errors;
};
