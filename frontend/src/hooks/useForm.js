import { useState } from 'react';

export default function useForm(initialValues, validators) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const getFieldError = (field, values) => {
    return validators[field]?.(values) || '';
  };

  const handleChange = (field, value) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);

    setErrors((prev) => {
      const updatedErrors = { ...prev };

      Object.keys(touched).forEach((touchedField) => {
        if (!touched[touchedField]) return;

        const error = getFieldError(touchedField, updatedData);

        if (error) {
          updatedErrors[touchedField] = error;
        } else {
          delete updatedErrors[touchedField];
        }
      });

      return updatedErrors;
    });
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    const error = getFieldError(field, formData);

    setErrors((prev) => {
      const updatedErrors = { ...prev };

      if (error) {
        updatedErrors[field] = error;
      } else {
        delete updatedErrors[field];
      }

      return updatedErrors;
    });
  };

  const validate = () => {
    const newErrors = {};

    Object.keys(validators).forEach((field) => {
      const error = getFieldError(field, formData);

      if (error) {
        newErrors[field] = error;
      }
    });

    setTouched(
      Object.fromEntries(Object.keys(validators).map((field) => [field, true]))
    );

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setFormData(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    formData,
    setFormData,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
  };
}
