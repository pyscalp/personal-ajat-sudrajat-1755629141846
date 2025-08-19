import React from 'react';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Code, Layout, TrendingUp, Smartphone, Cloud, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Services page component.
 * @param {object} props - No props.
 */
function Services() {
  const servicesData = [
    {
      icon: Code,
      title: 'Custom Web Development',
      description: 'Membangun aplikasi web kustom yang kuat dan skalabel menggunakan teknologi terkini seperti React, Node.js, dan database modern.',
      features: [
        'Frontend Development (React)',
        'Backend Development (Node.js/Express)',
        'Database Integration (MongoDB/PostgreSQL)',
        'API Development',
      ],
    },
    {
      icon: Layout,
      title: 'UI/UX Design & Prototyping',
      description: 'Merancang antarmuka pengguna yang intuitif dan pengalaman pengguna yang menarik, memastikan kepuasan pengguna maksimal.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design & Branding',
        'Usability Testing',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing Strategy',
      description: 'Mengembangkan strategi pemasaran digital yang komprehensif untuk meningkatkan visibilitas online, lalu lintas, dan konversi.',
      features: [
        'SEO Optimization',
        'Content Marketing',
        'Social Media Management',
        'Email Marketing Campaigns',
      ],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Membangun aplikasi mobile yang responsif dan berkinerja tinggi untuk platform iOS dan Android.',
      features: [
        'Native iOS/Android Apps',
        'Cross-Platform Apps (React Native)',
        'App Store Submission',
        'Maintenance & Support',
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud & Hosting Solutions',
      description: 'Membantu Anda mengelola infrastruktur cloud dan memastikan website Anda selalu online dan berkinerja optimal.',
      features: [
        'Cloud Deployment (Vercel, Netlify)',
        'Server Configuration',
        'Performance Optimization',
        'Security & Backup',
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Website Maintenance & Support',
      description: 'Menyediakan dukungan berkelanjutan, pembaruan keamanan, dan pemeliharaan untuk menjaga website Anda tetap optimal.',
      features: [
        'Regular Updates',
        'Security Monitoring',
        'Bug Fixing',
        'Performance Monitoring',
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section for Services Page */}
      <section className="text-center mb-16">
        <motion.h1
          className="text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Comprehensive Services
        </motion.h1>
        <motion.p
          className="text-xl text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Kami menawarkan berbagai layanan digital yang disesuaikan untuk memenuhi kebutuhan unik Anda.
        </motion.p>
      </section>

      {/* Service Cards */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>

      {/* Pricing Section (Simplified) */}
      <section className="mb-16 bg-light p-10 rounded-lg shadow-inner">
        <h2 className="text-4xl font-bold text-dark text-center mb-8">Pricing & Packages</h2>
        <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
          Kami menawarkan paket yang fleksibel dan dapat disesuaikan. Hubungi kami untuk penawaran khusus yang sesuai dengan anggaran dan kebutuhan proyek Anda.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Basic Package */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-primary"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-dark mb-4">Basic Package</h3>
            <p className="text-5xl font-extrabold text-primary mb-6">Rp 5 Juta<span className="text-xl text-gray-500">/proyek</span></p>
            <ul className="text-gray-600 text-left mb-8 space-y-2">
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Website Landing Page</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Desain Responsif</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Integrasi Formulir Kontak</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Dukungan Dasar</li>
            </ul>
            <Button variant="primary">Pilih Paket Ini</Button>
          </motion.div>

          {/* Standard Package */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-accent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-dark mb-4">Standard Package</h3>
            <p className="text-5xl font-extrabold text-accent mb-6">Rp 15 Juta<span className="text-xl text-gray-500">/proyek</span></p>
            <ul className="text-gray-600 text-left mb-8 space-y-2">
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Website Multi-halaman</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Desain UI/UX Kustom</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> SEO Dasar</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Integrasi CMS</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Dukungan Prioritas</li>
            </ul>
            <Button variant="primary">Pilih Paket Ini</Button>
          </motion.div>

          {/* Premium Package */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-blue-700"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-dark mb-4">Premium Package</h3>
            <p className="text-5xl font-extrabold text-blue-700 mb-6">Rp 30 Juta+<span className="text-xl text-gray-500">/proyek</span></p>
            <ul className="text-gray-600 text-left mb-8 space-y-2">
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Aplikasi Web Kustom Penuh</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Integrasi Sistem Kompleks</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Strategi Digital Lengkap</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Pemeliharaan & Dukungan 24/7</li>
              <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" /> Konsultasi Eksklusif</li>
            </ul>
            <Button variant="primary">Konsultasi Sekarang</Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-4xl font-bold text-dark text-center mb-8">Why Choose Us?</h2>
        <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
          Kami berkomitmen untuk memberikan nilai terbaik dan memastikan kesuksesan proyek Anda.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, serviceIndex) => (
            <motion.div
              key={serviceIndex}
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: serviceIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-dark mb-4 flex items-center">
                <service.icon size={24} className="text-primary mr-3" /> {service.title}
              </h3>
              <ul className="space-y-2 text-gray-600">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center rounded-lg shadow-xl">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Dapatkan Penawaran Kustom Hari Ini!
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kami siap membantu Anda membangun solusi digital impian Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="px-8 py-4 text-lg">
                Konsultasi Gratis
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;