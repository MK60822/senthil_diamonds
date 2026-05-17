"use client";

import { motion } from 'framer-motion';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ManufacturingSection from './components/ManufacturingSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import { fadeInUp } from '../lib/animations';

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <motion.div className="container mt-28 space-y-24 pb-20">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <AboutSection />
        </motion.div>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <ManufacturingSection />
        </motion.div>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <TestimonialsSection />
        </motion.div>
      </motion.div>
      <ContactSection compact />
    </main>
  );
}
