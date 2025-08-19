import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import GallerySection from '../components/GallerySection';
import { Link } from 'react-router-dom';
import { Code, Layout, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Home page component.
 * @param {object} props - No props.
 */
function Home() {
  const servicesData = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Membangun website modern, responsif, dan berkinerja tinggi untuk bisnis Anda.',
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      description: 'Menciptakan pengalaman pengguna yang intuitif dan antarmuka yang menarik secara visual.',
    },
    {
      icon: TrendingUp,
      title: 'Digital Strategy',
      description: 'Merancang strategi digital yang efektif untuk pertumbuhan dan visibilitas online Anda.',
    },
  ];

  const testimonialsData = [
    {
      quote: 'Ajat Sudrajat memberikan solusi yang luar biasa dan melampaui ekspektasi kami. Profesionalisme dan kualitas kerjanya sangat patut diacungi jempol!',
      author: 'Budi Santoso',
      title: 'CEO, PT. Inovasi Digital',
    },
    {
      quote: 'Sangat puas dengan hasil desain dan pengembangan website kami. Komunikasi yang baik dan pengerjaan yang cepat.',
      author: 'Siti Aminah',
      title: 'Owner, Toko Kreatif',
    },
  ];

  return (
    <>
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-dark mb-4">Our Core Services</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Kami menawarkan berbagai layanan untuk membantu Anda mencapai tujuan digital Anda.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.15}
              />
            ))}
          </div>
          <div className="mt-12">
            <Link to="/services">
              <Button variant="outline">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-dark mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Dengarkan langsung dari mereka yang telah merasakan dampak positif dari kerja sama dengan kami.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                title={testimonial.title}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Siap Memulai Proyek Anda?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Jangan ragu untuk menghubungi kami. Mari wujudkan ide-ide brilian Anda!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="px-8 py-4 text-lg">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <GallerySection
        title="Our Recent Works"
        subtitle="Lihat beberapa proyek terbaru kami yang menunjukkan kualitas dan kreativitas."
        limit={6}
      />
    </>
  );
}

export default Home;