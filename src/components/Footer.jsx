import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

/**
 * Footer component for the website.
 */
const Footer = () => {
  return (
    <footer className="bg-text text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Toko Ajat</h3>
          <p className="text-gray-300 text-sm">
            Menyediakan produk dan layanan terbaik untuk memenuhi kebutuhan Anda. Kualitas dan kepuasan pelanggan adalah prioritas kami.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-300 hover:text-primary transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/about" className="text-gray-300 hover:text-primary transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="text-gray-300 hover:text-primary transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="text-gray-300 hover:text-primary transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/contact" className="text-gray-300 hover:text-primary transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Jl. Contoh No. 123, Kota Fiktif</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@tokoajat.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Globe size={24} /> {/* Using Globe as a generic social icon */}
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Globe size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Globe size={24} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Globe size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Toko Ajat. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;