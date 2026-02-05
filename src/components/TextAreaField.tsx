import React from 'react';

interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  errors?: string[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
}

/**
 * Reusable TextArea Field Component with built-in error display
 * Follows clean code principles: single responsibility, clear naming
 */
export const TextAreaField: React.FC<TextAreaFieldProps> = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  errors = [],
  placeholder,
  disabled = false,
  required = false,
  rows = 4,
}) => {
  const hasErrors = errors.length > 0;
  const textareaClassName = `
    w-full px-4 py-2 border rounded-lg 
    focus:outline-none focus:ring-2 
    disabled:bg-gray-100 disabled:cursor-not-allowed
    transition-colors duration-200
    resize-none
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
      
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={textareaClassName}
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
