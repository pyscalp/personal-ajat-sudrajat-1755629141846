import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * HeroSection component for the main landing page.
 * @param {object} props - No props.
 */
function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-800 opacity-90"></div>
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}></div> {/* Optional: Add a subtle background image */}

      <motion.div
        className="relative z-10 text-white px-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
          variants={itemVariants}
        >
          <span className="block">Transforming Ideas into Reality</span>
          <span className="block text-accent mt-2">with Ajat Sudrajat</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Your trusted partner for innovative solutions and exceptional results.
          We bring your vision to life with precision and passion.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link to="/contact">
            <Button variant="primary" className="text-lg px-8 py-4">
              Get in Touch
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;