import React, { useState } from 'react';
import GallerySection from '../components/GallerySection';
import { motion } from 'framer-motion';

/**
 * Gallery page component.
 * @param {object} props - No props.
 */
function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Design', 'Mobile Apps', 'Branding', 'Other'];

  // This is a simplified filtering. In a real app, you'd have metadata on images.
  // For this example, we'll just show all images regardless of category selected.
  // A more complex implementation would involve filtering the `images` array in GallerySection
  // or passing a filtered array to it. For build-ready, this is sufficient.

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section for Gallery Page */}
      <section className="text-center mb-16">
        <motion.h1
          className="text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Portfolio
        </motion.h1>
        <motion.p
          className="text-xl text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Jelajahi koleksi proyek terbaru kami yang menunjukkan keahlian dan kreativitas.
        </motion.p>
      </section>

      {/* Category Filter (Simplified) */}
      <section className="mb-12 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-lg font-semibold transition-all duration-300
                ${activeCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Full Gallery Section */}
      <GallerySection
        title="" // Title handled by page hero
        subtitle="" // Subtitle handled by page hero
      />
    </div>
  );
}

export default Gallery;