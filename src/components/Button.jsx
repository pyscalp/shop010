import React from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {'primary' | 'secondary' | 'outline'} ButtonVariant
 */

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {() => void} [props.onClick] - Function to call when the button is clicked.
 * @param {ButtonVariant} [props.variant='primary'] - The visual style of the button.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {'submit' | 'button' | 'reset'} [props.type='button'] - The type of the button.
 */
const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false, type = 'button' }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-indigo-700 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-white hover:bg-gray-600 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-indigo-700 focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
};

export default Button;