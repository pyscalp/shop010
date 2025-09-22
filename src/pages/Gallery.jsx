import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GallerySection from '../components/GallerySection';

/**
 * Gallery page component.
 */
const Gallery = () => {
  const allImages = [
    { src: '/images/placeholder-1.svg', category: 'Produk Unggulan' },
    { src: '/images/placeholder-2.svg', category: 'Proyek Terbaru' },
    { src: '/images/placeholder-3.svg', category: 'Produk Unggulan' },
    { src: '/images/placeholder-4.svg', category: 'Acara & Event' },
    { src: '/images/placeholder-5.svg', category: 'Proyek Terbaru' },
    { src: '/images/placeholder-6.svg', category: 'Produk Unggulan' },
    { src: '/images/placeholder-1.svg', category: 'Acara & Event' },
    { src: '/images/placeholder-2.svg', category: 'Proyek Terbaru' },
    { src: '/images/placeholder-3.svg', category: 'Acara & Event' },
  ];

  const categories = ['Semua', ...new Set(allImages.map(img => img.category))];
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredImages = activeCategory === 'Semua'
    ? allImages
    : allImages.filter(img => img.category === activeCategory);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Gallery */}
        <motion.section
          className="text-center mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1 variants={itemVariants} className="text-5xl font-bold text-text mb-4">
            Galeri Kami
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-secondary max-w-3xl mx-auto">
            Jelajahi koleksi visual kami yang menampilkan produk, proyek, dan momen spesial Toko Ajat.
          </motion.p>
        </motion.section>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={index}
              variants={itemVariants}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <GallerySection
          images={filteredImages.map(img => img.src)}
          title="" // Title handled by this page
          description="" // Description handled by this page
        />
      </div>
    </div>
  );
};

export default Gallery;