import React from 'react';

const Input = React.memo(({ label, type = 'text', name, value, onChange, error, placeholder, required = false, className = '', ...props }) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full px-4 py-2 border rounded-md outline-none transition-colors focus:ring-2 focus:ring-primary/20 ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-primary'
                    }`}
                {...props}
            />
            {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
        </div>
    );
});

export default Input;

