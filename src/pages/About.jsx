import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Building } from 'lucide-react';
import Card from '../components/Card';

/**
 * About page component.
 */
const About = () => {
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

  const teamMembers = [
    { name: 'Ajat Sudrajat', role: 'Pendiri & CEO', image: '/images/placeholder-1.svg' },
    { name: 'Siti Rahayu', role: 'Manajer Operasional', image: '/images/placeholder-2.svg' },
    { name: 'Budi Cahyono', role: 'Kepala Pemasaran', image: '/images/placeholder-3.svg' },
  ];

  const values = [
    { icon: <Heart size={36} className="text-primary mb-3" />, title: 'Integritas', description: 'Menjalankan bisnis dengan jujur dan transparan.' },
    { icon: <Users size={36} className="text-primary mb-3" />, title: 'Pelanggan Prioritas', description: 'Fokus pada kepuasan dan kebutuhan pelanggan.' },
    { icon: <Building size={36} className="text-primary mb-3" />, title: 'Inovasi', description: 'Terus beradaptasi dan menghadirkan solusi baru.' },
  ];

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero About */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1 variants={itemVariants} className="text-5xl font-bold text-text mb-4">
            Tentang Toko Ajat
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-secondary max-w-3xl mx-auto">
            Kami adalah Toko Ajat, didirikan dengan visi untuk menyediakan produk dan layanan berkualitas tinggi yang dapat diandalkan oleh masyarakat.
          </motion.p>
        </motion.section>

        {/* Company Story */}
        <motion.section
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-text mb-6 text-center">
            Kisah Kami
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-secondary mb-4">
            Toko Ajat dimulai dari sebuah ide sederhana: bagaimana jika ada tempat di mana kualitas dan pelayanan prima menjadi standar? Sejak didirikan pada tahun 20XX, kami telah tumbuh menjadi penyedia terpercaya berbagai produk, melayani ribuan pelanggan dengan dedikasi. Perjalanan kami ditandai dengan komitmen tak tergoyahkan terhadap kepuasan pelanggan dan inovasi berkelanjutan.
          </motion.p>
          <motion.p variants={itemVariants} className="text-lg text-secondary">
            Setiap langkah yang kami ambil selalu berlandaskan pada nilai-nilai inti kami, memastikan bahwa setiap interaksi dan setiap produk yang kami tawarkan mencerminkan standar tertinggi. Kami bangga dengan apa yang telah kami bangun dan bersemangat untuk masa depan.
          </motion.p>
        </motion.section>

        {/* Our Mission & Vision */}
        <motion.section
          className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Card animationProps={{ variants: itemVariants }}>
            <h3 className="text-2xl font-bold text-primary mb-4">Misi Kami</h3>
            <p className="text-secondary">
              Menjadi mitra terpercaya bagi pelanggan dengan menyediakan produk dan layanan inovatif yang melebihi ekspektasi, serta berkontribusi positif bagi komunitas.
            </p>
          </Card>
          <Card animationProps={{ variants: itemVariants }}>
            <h3 className="text-2xl font-bold text-primary mb-4">Visi Kami</h3>
            <p className="text-secondary">
              Mewujudkan Toko Ajat sebagai pemimpin pasar dalam industri kami, dikenal karena kualitas, integritas, dan komitmen terhadap keunggulan.
            </p>
          </Card>
        </motion.section>

        {/* Our Values */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-text mb-8 text-center">
            Nilai-Nilai Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center" animationProps={{ variants: itemVariants }}>
                <div className="flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold text-text mb-2">{value.title}</h3>
                <p className="text-secondary">{value.description}</p>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-text mb-8 text-center">
            Tim Kami
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center" animationProps={{ variants: itemVariants }}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-text">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;