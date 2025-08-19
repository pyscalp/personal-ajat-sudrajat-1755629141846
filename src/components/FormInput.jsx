import React from 'react';
import { useFormContext } from 'react-hook-form';

/**
 * Reusable FormInput component integrated with React Hook Form.
 * @param {object} props - Component props.
 * @param {string} props.name - The name of the input field (for React Hook Form).
 * @param {string} props.label - The label text for the input.
 * @param {string} [props.type='text'] - The HTML input type (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder] - The placeholder text for the input.
 * @param {object} [props.validation] - React Hook Form validation rules.
 * @param {string} [props.className] - Additional Tailwind CSS classes for the input.
 * @param {boolean} [props.isTextArea=false] - If true, renders a textarea instead of input.
 */
function FormInput({ name, label, type = 'text', placeholder, validation, className = '', isTextArea = false }) {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  const inputClasses = `w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
    error ? 'border-red-500' : 'border-gray-300'
  } ${className}`;

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 text-sm font-semibold mb-2">
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          className={`${inputClasses} min-h-[100px]`}
          {...register(name, validation)}
        ></textarea>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className={inputClasses}
          {...register(name, validation)}
        />
      )}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error.message}</p>
      )}
    </div>
  );
}

export default FormInput;