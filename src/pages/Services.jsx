import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { Package, Truck, CreditCard, Check } from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  const serviceCards = [
    {
      icon: <Package size={48} className="text-primary mb-4" />,
      title: 'Pengadaan Produk',
      description: 'Kami menyediakan berbagai macam produk berkualitas tinggi dari berbagai kategori untuk kebutuhan personal maupun bisnis Anda.',
      features: ['Produk Elektronik', 'Perlengkapan Rumah', 'Alat Kantor', 'Fashion & Aksesoris'],
      price: 'Mulai dari Rp 50.000',
    },
    {
      icon: <Truck size={48} className="text-primary mb-4" />,
      title: 'Layanan Pengiriman',
      description: 'Nikmati kemudahan pengiriman cepat dan aman ke seluruh wilayah. Kami bekerja sama dengan kurir terpercaya.',
      features: ['Pengiriman Reguler', 'Pengiriman Ekspres', 'Pelacakan Real-time', 'Asuransi Pengiriman'],
      price: 'Sesuai Jarak & Berat',
    },
    {
      icon: <CreditCard size={48} className="text-primary mb-4" />,
      title: 'Sistem Pembayaran Fleksibel',
      description: 'Berbagai pilihan metode pembayaran yang aman dan nyaman untuk memudahkan transaksi Anda.',
      features: ['Transfer Bank', 'Kartu Kredit/Debit', 'E-Wallet', 'Cicilan Tanpa Kartu Kredit'],
      price: 'Gratis Biaya Admin',
    },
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
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Services */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1 variants={itemVariants} className="text-5xl font-bold text-text mb-4">
            Layanan Kami
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-secondary max-w-3xl mx-auto">
            Toko Ajat menawarkan beragam layanan untuk memastikan pengalaman berbelanja Anda optimal dan memuaskan.
          </motion.p>
        </motion.section>

        {/* Service Cards */}
        <motion.section
          className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {serviceCards.map((service, index) => (
            <Card key={index} animationProps={{ variants: itemVariants }} className="flex flex-col items-center text-center p-6">
              {service.icon}
              <h3 className="text-2xl font-semibold text-text mb-3">{service.title}</h3>
              <p className="text-secondary mb-4 flex-grow">{service.description}</p>
              <div className="w-full text-left mb-4">
                <h4 className="font-semibold text-primary mb-2">Fitur Unggulan:</h4>
                <ul className="space-y-1 text-secondary">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check size={18} className="text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full text-center mt-auto">
                <p className="text-2xl font-bold text-accent mb-4">{service.price}</p>
                <Link to="/contact">
                  <Button variant="primary">Dapatkan Penawaran</Button>
                </Link>
              </div>
            </Card>
          ))}
        </motion.section>

        {/* Custom Service CTA */}
        <motion.section
          className="py-16 bg-primary text-white text-center rounded-lg shadow-lg"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
            Butuh Solusi Kustom?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl mb-8 max-w-2xl mx-auto">
            Jika Anda memiliki kebutuhan khusus yang tidak tercantum di atas, jangan ragu untuk menghubungi tim ahli kami.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/contact">
              <Button variant="primary" className="bg-accent hover:bg-pink-600 focus:ring-accent">
                Konsultasi Gratis
              </Button>
            </Link>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;