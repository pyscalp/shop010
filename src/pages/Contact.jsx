import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * Contact page component.
 */
const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after successful submission
  };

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
        {/* Hero Contact */}
        <motion.section
          className="text-center mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1 variants={itemVariants} className="text-5xl font-bold text-text mb-4">
            Hubungi Kami
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-secondary max-w-3xl mx-auto">
            Kami senang mendengar dari Anda! Jangan ragu untuk menghubungi kami melalui formulir di bawah atau informasi kontak kami.
          </motion.p>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.section
            className="bg-white p-8 rounded-lg shadow-md"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-text mb-6">
              Kirim Pesan
            </motion.h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                id="name"
                type="text"
                register={register}
                error={errors.name}
                placeholder="Masukkan nama lengkap Anda"
              />
              <FormField
                label="Email"
                id="email"
                type="email"
                register={register}
                error={errors.email}
                placeholder="Masukkan alamat email Anda"
              />
              <FormField
                label="Subjek"
                id="subject"
                type="text"
                register={register}
                error={errors.subject}
                placeholder="Subjek pesan Anda"
              />
              <FormField
                label="Pesan Anda"
                id="message"
                type="textarea"
                register={register}
                error={errors.message}
                placeholder="Tulis pesan Anda di sini..."
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
            </form>
          </motion.section>

          {/* Contact Info & Map */}
          <motion.section
            className="flex flex-col gap-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Info */}
            <Card animationProps={{ variants: itemVariants }}>
              <h2 className="text-3xl font-bold text-text mb-6">Informasi Kontak</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-lg text-secondary">
                  <Mail size={24} className="text-primary" />
                  <span>info@tokoajat.com</span>
                </div>
                <div className="flex items-center gap-4 text-lg text-secondary">
                  <Phone size={24} className="text-primary" />
                  <span>(021) 123-4567</span>
                </div>
                <div className="flex items-start gap-4 text-lg text-secondary">
                  <MapPin size={24} className="text-primary mt-1" />
                  <span>Jl. Contoh No. 123, Kelurahan Fiktif, Kecamatan Fiktif, Kota Fiktif, 12345</span>
                </div>
              </div>
            </Card>

            {/* Map */}
            <Card animationProps={{ variants: itemVariants }} className="flex-grow">
              <h2 className="text-3xl font-bold text-text mb-6">Lokasi Kami</h2>
              <div className="w-full h-64 bg-gray-200 rounded-md overflow-hidden">
                {/* Placeholder for a map or an actual iframe if desired */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.386708404285!2d106.8166667!3d-6.2128889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e2e2e2e2e2%3A0x123456789abcdef!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Toko Ajat"
                ></iframe>
              </div>
            </Card>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Contact;