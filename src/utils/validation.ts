// Form validation utilities following clean code principles

export interface ValidationRule {
  validate: (value: string) => boolean;
  errorMessage: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const createValidationRule = (
  validate: (value: string) => boolean,
  errorMessage: string
): ValidationRule => ({
  validate,
  errorMessage,
});

export const validateField = (
  value: string,
  rules: ValidationRule[]
): ValidationResult => {
  const errors = rules
    .filter(rule => !rule.validate(value))
    .map(rule => rule.errorMessage);

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Common validation rules
export const VALIDATION_RULES = {
  required: (fieldName: string): ValidationRule =>
    createValidationRule(
      (value) => value.trim().length > 0,
      `${fieldName} is required`
    ),

  minLength: (fieldName: string, minLength: number): ValidationRule =>
    createValidationRule(
      (value) => value.trim().length >= minLength,
      `${fieldName} must be at least ${minLength} characters`
    ),

  maxLength: (fieldName: string, maxLength: number): ValidationRule =>
    createValidationRule(
      (value) => value.trim().length <= maxLength,
      `${fieldName} must not exceed ${maxLength} characters`
    ),

  email: (): ValidationRule =>
    createValidationRule(
      (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      'Please enter a valid email address'
    ),

  alphanumeric: (fieldName: string): ValidationRule =>
    createValidationRule(
      (value) => /^[a-zA-Z0-9]+$/.test(value),
      `${fieldName} must contain only letters and numbers`
    ),
};
