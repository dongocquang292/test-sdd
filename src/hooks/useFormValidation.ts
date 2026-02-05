import { useState } from 'react';
import { validateField } from '../utils/validation';
import type { ValidationRule } from '../utils/validation';

interface UseFormValidationReturn<T> {
  errors: Record<keyof T, string[]>;
  validateSingleField: (fieldName: keyof T, value: string) => boolean;
  validateAllFields: (data: T) => boolean;
  clearFieldErrors: (fieldName: keyof T) => void;
  clearAllErrors: () => void;
}

/**
 * Custom hook for form validation with proper error handling
 * Follows clean code principles with separation of concerns
 */
export const useFormValidation = <T extends Record<string, string>>(
  validationRules: Record<keyof T, ValidationRule[]>
): UseFormValidationReturn<T> => {
  const initialErrors = Object.keys(validationRules).reduce(
    (acc, key) => ({ ...acc, [key]: [] }),
    {} as Record<keyof T, string[]>
  );

  const [errors, setErrors] = useState<Record<keyof T, string[]>>(initialErrors);

  const validateSingleField = (fieldName: keyof T, value: string): boolean => {
    const rules = validationRules[fieldName];
    const result = validateField(value, rules);

    setErrors((prev) => ({
      ...prev,
      [fieldName]: result.errors,
    }));

    return result.isValid;
  };

  const validateAllFields = (data: T): boolean => {
    const newErrors = { ...initialErrors };
    let isFormValid = true;

    Object.keys(validationRules).forEach((key) => {
      const fieldName = key as keyof T;
      const rules = validationRules[fieldName];
      const result = validateField(data[fieldName], rules);

      newErrors[fieldName] = result.errors;

      if (!result.isValid) {
        isFormValid = false;
      }
    });

    setErrors(newErrors);
    return isFormValid;
  };

  const clearFieldErrors = (fieldName: keyof T) => {
    setErrors((prev) => ({
      ...prev,
      [fieldName]: [],
    }));
  };

  const clearAllErrors = () => {
    setErrors(initialErrors);
  };

  return {
    errors,
    validateSingleField,
    validateAllFields,
    clearFieldErrors,
    clearAllErrors,
  };
};
