import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {string} [props.title] - Optional title for the card.
 * @param {string} [props.description] - Optional description for the card.
 * @param {object} [props.animationProps] - Framer Motion animation properties.
 */
const Card = ({ children, className = '', title, description, animationProps }) => {
  return (
    <motion.div
      className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ${className}`}
      {...animationProps}
    >
      {title && <h3 className="text-xl font-semibold mb-2 text-text">{title}</h3>}
      {description && <p className="text-secondary mb-4">{description}</p>}
      {children}
    </motion.div>
  );
};

export default Card;