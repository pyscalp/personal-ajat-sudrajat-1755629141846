import React from 'react';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 * @param {object} props - No props.
 */
function Contact() {
  const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'info@ajatsudrajat.com', link: 'mailto:info@ajatsudrajat.com' },
    { icon: Phone, label: 'Call Us', value: '+62 812-3456-7890', link: 'tel:+6281234567890' },
    { icon: MapPin, label: 'Our Location', value: 'Jl. Contoh No. 123, Kota Fiktif, Indonesia', link: 'https://maps.google.com/?q=Jl.+Contoh+No.+123,+Kota+Fiktif,+Indonesia' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section for Contact Page */}
      <section className="text-center mb-16">
        <motion.h1
          className="text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch
        </motion.h1>
        <motion.p
          className="text-xl text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir atau informasi kontak di bawah ini.
        </motion.p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <ContactForm />
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {/* Contact Details */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-3xl font-bold text-dark mb-6">Informasi Kontak</h3>
            <ul className="space-y-6">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <item.icon size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-lg font-semibold text-gray-800">{item.label}</p>
                    {item.link ? (
                      <a href={item.link} className="text-gray-600 hover:text-primary transition-colors duration-300">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-600">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-3xl font-bold text-dark mb-6">Lokasi Kami</h3>
            <div className="w-full h-64 bg-gray-200 rounded-md overflow-hidden">
              {/* Placeholder for Google Maps iframe or image */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.500293670697!2d106.8209863147699!3d-6.194729995507316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f43a0d9b5e3d%3A0x7d2e3f4a5b6c7d8e!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location on Map"
              ></iframe>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-3xl font-bold text-dark mb-6">Ikuti Kami</h3>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary transition-colors duration-300"
                  aria-label={`Follow us on ${social.label}`}
                >
                  <social.icon size={36} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;