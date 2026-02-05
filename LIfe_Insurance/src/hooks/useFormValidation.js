import { useState } from 'react';
import { getFormErrors } from '../utils/validators';

const useFormValidation = (initialValues, validationRules) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : value;

        setValues({
            ...values,
            [name]: val,
        });

        // Clear error for this field when user types
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched({
            ...touched,
            [name]: true,
        });

        const fieldErrors = getFormErrors(values, { [name]: validationRules[name] });
        setErrors({
            ...errors,
            ...fieldErrors,
        });
    };

    const validate = () => {
        const formErrors = getFormErrors(values, validationRules);
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    const resetForm = () => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
    };

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        validate,
        resetForm,
        setValues
    };
};

export default useFormValidation;
