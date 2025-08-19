import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * GallerySection component for displaying images with animations and lightbox.
 * @param {object} props - Component props.
 * @param {string} [props.title] - Optional title for the section.
 * @param {string} [props.subtitle] - Optional subtitle for the section.
 * @param {number} [props.limit] - Optional limit for the number of images to display.
 */
function GallerySection({ title, subtitle, limit }) {
  const images = [
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
    '/images/gallery-4.svg',
    '/images/gallery-5.svg',
    '/images/gallery-6.svg',
    '/images/gallery-1.svg', // More images for full gallery
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
  ];

  const displayedImages = limit ? images.slice(0, limit) : images;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  const openLightbox = (src) => {
    setCurrentImage(src);
    setLightboxOpen(true);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage('');
    if (typeof window !== 'undefined') {
      document.body.style.overflow = ''; // Restore scrolling
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="py-16 bg-light">
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="text-4xl font-bold text-center text-dark mb-4">{title}</h2>
        )}
        {subtitle && (
          <p className="text-xl text-center text-gray-600 mb-12">{subtitle}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {displayedImages.map((src, index) => (
            <motion.div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openLightbox(src)}
            >
              <img
                src={src}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
                loading="lazy" // Lazy-load images
              />
              <div className="absolute inset-0 bg-primary bg-opacity-0 group-hover:bg-opacity-70 flex items-center justify-center transition-all duration-300">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Project
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-lg"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
          >
            <img
              src={currentImage}
              alt="Lightbox Image"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-300"
              aria-label="Close Lightbox"
            >
              <X size={36} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default GallerySection;