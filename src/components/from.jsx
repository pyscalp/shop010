// src/components/FormField.jsx
import React from 'react';

/**
 * Reusable FormField component for input and textarea with validation.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the form field.
 * @param {string} props.id - The unique ID for the input/textarea.
 * @param {string} props.type - The type of the input (e.g., 'text', 'email', 'password'). Use 'textarea' for a textarea.
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for this field from react-hook-form.
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 */
const FormField = ({ label, id, type, register, error, placeholder = '', className = '' }) => {
  const inputClasses = `w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${
    error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
  }`;

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={id} className="block text-sm font-medium text-text mb-1">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          {...register(id)}
          placeholder={placeholder}
          rows="4"
          className={inputClasses}
        ></textarea>
      ) : (
        <input
          id={id}
          type={type}
          {...register(id)}
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default FormField;