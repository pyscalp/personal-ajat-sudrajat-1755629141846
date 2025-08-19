import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component for displaying content.
 * @param {object} props - Component props.
 * @param {string} [props.className] - Additional Tailwind CSS classes.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {boolean} [props.animate] - Whether to apply Framer Motion fade-in animation.
 * @param {number} [props.delay] - Delay for the animation (if animate is true).
 */
function Card({ className = '', children, animate = false, delay = 0 }) {
  const cardClasses = `bg-white rounded-lg shadow-lg p-6 ${className}`;

  if (animate) {
    return (
      <motion.div
        className={cardClasses}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses}>
      {children}
    </div>
  );
}

export default Card;