import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, User } from 'lucide-react';

/**
 * Footer component for site-wide information and navigation.
 * @param {object} props - No props.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  return (
    <footer className="bg-dark text-gray-300 py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1">
          <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2 mb-4">
            <User size={28} /> Ajat Sudrajat
          </Link>
          <p className="text-sm">
            Dedicated to delivering excellence and innovation in every project. Your vision, our expertise.
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-primary" />
              <a href="mailto:info@ajatsudrajat.com" className="hover:text-primary">info@ajatsudrajat.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-primary" />
              <a href="tel:+6281234567890" className="hover:text-primary">+62 812-3456-7890</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={18} className="text-primary mt-1" />
              <span>Jl. Contoh No. 123, Kota Fiktif, Indonesia</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-300"
                aria-label={`Follow us on ${social.icon.displayName}`}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
        &copy; {currentYear} Ajat Sudrajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;