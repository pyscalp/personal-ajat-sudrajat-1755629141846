import React from 'react';
import Card from './Card';
import { motion } from 'framer-motion';

/**
 * ServiceCard component to display individual service details.
 * @param {object} props - Component props.
 * @param {React.ElementType} props.icon - Lucide React icon component.
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 * @param {number} [props.delay=0] - Animation delay.
 */
function ServiceCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <Card animate delay={delay} className="text-center hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-center mb-4">
        <Icon size={48} className="text-primary" />
      </div>
      <h3 className="text-2xl font-semibold text-dark mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;