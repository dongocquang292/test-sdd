import React, { useState } from 'react';
import { InputField } from './InputField';
import { TextAreaField } from './TextAreaField';
import { Button } from './Button';
import { useFormValidation } from '../hooks/useFormValidation';
import { useLoading } from '../hooks/useLoading';
import { VALIDATION_RULES } from '../utils/validation';
import type { FormData } from '../types/form';

/**
 * Example Form Component demonstrating:
 * - Clean code structure with small, focused components
 * - Input validation with clear error messages
 * - Loading state to prevent spam clicks
 * - Proper separation of concerns
 */
export const ExampleForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    message: '',
  });

  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Validation rules for each field
  const validationRules = {
    username: [
      VALIDATION_RULES.required('Username'),
      VALIDATION_RULES.minLength('Username', 3),
      VALIDATION_RULES.maxLength('Username', 20),
      VALIDATION_RULES.alphanumeric('Username'),
    ],
    email: [
      VALIDATION_RULES.required('Email'),
      VALIDATION_RULES.email(),
    ],
    message: [
      VALIDATION_RULES.required('Message'),
      VALIDATION_RULES.minLength('Message', 10),
      VALIDATION_RULES.maxLength('Message', 500),
    ],
  };

  const { errors, validateSingleField, validateAllFields, clearAllErrors } =
    useFormValidation<FormData>(validationRules);

  const { isLoading, withLoading } = useLoading();

  const handleFieldChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSubmitSuccess(false);
  };

  const handleFieldBlur = (field: keyof FormData) => {
    validateSingleField(field, formData[field]);
  };

  const simulateApiCall = async (data: FormData): Promise<void> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Form submitted:', data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(false);

    // Validate all fields before submission
    const isValid = validateAllFields(formData);

    if (!isValid) {
      return;
    }

    try {
      await withLoading(() => simulateApiCall(formData));
      
      // Success! Reset form
      setFormData({ username: '', email: '', message: '' });
      clearAllErrors();
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Example Form
      </h2>

      {submitSuccess && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          Form submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <InputField
          id="username"
          label="Username"
          type="text"
          value={formData.username}
          onChange={(value) => handleFieldChange('username', value)}
          onBlur={() => handleFieldBlur('username')}
          errors={errors.username}
          placeholder="Enter your username"
          disabled={isLoading}
          required
        />

        <InputField
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) => handleFieldChange('email', value)}
          onBlur={() => handleFieldBlur('email')}
          errors={errors.email}
          placeholder="Enter your email"
          disabled={isLoading}
          required
        />

        <TextAreaField
          id="message"
          label="Message"
          value={formData.message}
          onChange={(value) => handleFieldChange('message', value)}
          onBlur={() => handleFieldBlur('message')}
          errors={errors.message}
          placeholder="Enter your message"
          disabled={isLoading}
          required
          rows={5}
        />

        <div className="flex gap-3">
          <Button
            type="submit"
            isLoading={isLoading}
            variant="primary"
            className="flex-1"
          >
            {isLoading ? 'Submitting...' : 'Submit'}
          </Button>

          <Button
            type="button"
            onClick={() => {
              setFormData({ username: '', email: '', message: '' });
              clearAllErrors();
              setSubmitSuccess(false);
            }}
            disabled={isLoading}
            variant="secondary"
          >
            Reset
          </Button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Features demonstrated:</strong>
        </p>
        <ul className="text-sm text-gray-600 list-disc list-inside mt-2">
          <li>Input validation with real-time feedback</li>
          <li>Loading state prevents spam clicks</li>
          <li>Clean component structure</li>
          <li>Accessible form elements</li>
        </ul>
      </div>
    </div>
  );
};
