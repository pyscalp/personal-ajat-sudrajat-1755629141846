import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} props.variant - The button style variant.
 * @param {string} [props.className] - Additional Tailwind CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {function} [props.onClick] - Click handler for the button.
 * @param {string} [props.type] - Button type (e.g., 'submit', 'button').
 * @param {boolean} [props.disabled] - Whether the button is disabled.
 */
function Button({ variant = 'primary', className = '', children, onClick, type = 'button', disabled = false }) {
  let baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-blue-700 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-600';
      break;
    case 'outline':
      variantClasses = 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-blue-700 focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;