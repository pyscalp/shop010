import React from 'react';
import HeroSection from '../components/HeroSection';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Users, Building } from 'lucide-react';
import GallerySection from '../components/GallerySection';

/**
 * Home page component.
 */
const Home = () => {
  const servicesPreview = [
    {
      icon: <Check size={48} className="text-primary mb-4" />,
      title: 'Produk Berkualitas',
      description: 'Kami hanya menyediakan produk terbaik yang telah teruji kualitasnya untuk kepuasan Anda.',
    },
    {
      icon: <Users size={48} className="text-primary mb-4" />,
      title: 'Pelayanan Ramah',
      description: 'Tim kami siap membantu Anda dengan pelayanan yang cepat, responsif, dan bersahabat.',
    },
    {
      icon: <Building size={48} className="text-primary mb-4" />,
      title: 'Solusi Terintegrasi',
      description: 'Dari konsultasi hingga implementasi, kami menawarkan solusi lengkap untuk setiap kebutuhan.',
    },
  ];

  const testimonials = [
    {
      quote: "Toko Ajat benar-benar membantu bisnis saya. Produknya berkualitas dan pelayanannya luar biasa!",
      author: "Budi Santoso",
      position: "Pemilik Usaha Kecil",
    },
    {
      quote: "Sangat puas dengan layanan Toko Ajat. Pengiriman cepat dan produk sesuai deskripsi. Rekomendasi!",
      author: "Siti Aminah",
      position: "Pelanggan Setia",
    },
    {
      quote: "Inovasi produk dari Toko Ajat selalu yang terdepan. Saya selalu menemukan apa yang saya butuhkan di sini.",
      author: "Joko Susilo",
      position: "Pengusaha",
    },
  ];

  const galleryImages = [
    '/images/placeholder-1.svg',
    '/images/placeholder-2.svg',
    '/images/placeholder-3.svg',
    '/images/placeholder-4.svg',
    '/images/placeholder-5.svg',
    '/images/placeholder-6.svg',
  ];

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
    <>
      <HeroSection />

      {/* Services Preview Section */}
      <motion.section
        className="py-16 bg-white"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-text mb-4">
            Mengapa Memilih Toko Ajat?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-secondary mb-12 max-w-3xl mx-auto">
            Kami berkomitmen untuk memberikan yang terbaik dalam setiap aspek bisnis kami.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesPreview.map((service, index) => (
              <Card
                key={index}
                className="text-center"
                animationProps={{ variants: itemVariants }}
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-text">{service.title}</h3>
                <p className="text-secondary">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-16 bg-background"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-text mb-4">
            Apa Kata Pelanggan Kami?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-secondary mb-12 max-w-3xl mx-auto">
            Dengarkan pengalaman mereka yang telah merasakan manfaat dari produk dan layanan Toko Ajat.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="flex flex-col items-center text-center p-6"
                animationProps={{ variants: itemVariants }}
              >
                <p className="text-lg italic text-text mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-secondary">{testimonial.position}</p>
              </Card>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Preview Section */}
      <GallerySection
        images={galleryImages.slice(0, 3)} // Show a preview of 3 images
        title="Sekilas Galeri Kami"
        description="Lihat beberapa contoh produk dan proyek yang telah kami kerjakan."
      />

      {/* Call to Action Section */}
      <motion.section
        className="py-20 bg-primary text-white text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
            Siap Memulai?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl mb-8 max-w-2xl mx-auto">
            Jangan ragu untuk menghubungi kami hari ini untuk konsultasi gratis atau penawaran khusus.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/contact">
              <Button variant="primary" className="bg-accent hover:bg-pink-600 focus:ring-accent">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;