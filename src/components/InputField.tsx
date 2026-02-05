import React from 'react';

interface InputFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  errors?: string[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
}

/**
 * Reusable Input Field Component with built-in error display
 * Follows clean code principles: single responsibility, clear naming
 */
export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  errors = [],
  placeholder,
  disabled = false,
  required = false,
}) => {
  const hasErrors = errors.length > 0;
  const inputClassName = `
    w-full px-4 py-2 border rounded-lg 
    focus:outline-none focus:ring-2 
    disabled:bg-gray-100 disabled:cursor-not-allowed
    transition-colors duration-200
    ${hasErrors 
      ? 'border-red-500 focus:ring-red-500' 
      : 'border-gray-300 focus:ring-blue-500'
    }
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className="mb-4">
      <label 
        htmlFor={id} 
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClassName}
        aria-invalid={hasErrors}
        aria-describedby={hasErrors ? `${id}-error` : undefined}
      />
      
      {hasErrors && (
        <div id={`${id}-error`} className="mt-1">
          {errors.map((error, index) => (
            <p key={index} className="text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
