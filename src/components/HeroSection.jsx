import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Hero Section component for the Home page.
 */
const HeroSection = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-gradient-to-r from-primary to-indigo-400 text-white overflow-hidden">
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black opacity-30"></div>

      <motion.div
        className="relative z-10 p-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          variants={itemVariants}
        >
          <span className="block">Toko Ajat:</span> Solusi Terbaik untuk Kebutuhan Anda
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Kami menyediakan berbagai produk dan layanan berkualitas tinggi dengan harga kompetitif dan pelayanan prima.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/services">
            <Button variant="primary" className="bg-accent hover:bg-pink-600 focus:ring-accent">
              Lihat Layanan Kami
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;