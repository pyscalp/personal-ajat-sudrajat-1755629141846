import React from 'react';
import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * TestimonialCard component to display customer testimonials.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} [props.title] - The author's title or company.
 * @param {number} [props.delay=0] - Animation delay.
 */
function TestimonialCard({ quote, author, title, delay = 0 }) {
  return (
    <Card animate delay={delay} className="flex flex-col items-center text-center p-8">
      <Quote size={48} className="text-primary mb-4 opacity-70" />
      <p className="text-lg text-gray-700 italic mb-4">"{quote}"</p>
      <div className="font-semibold text-dark text-xl">{author}</div>
      {title && <div className="text-gray-500 text-sm">{title}</div>}
    </Card>
  );
}

export default TestimonialCard;