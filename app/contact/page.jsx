"use client";

import { motion } from 'framer-motion';
import ContactSection from '../components/ContactSection';
import { fadeInUp } from '../../lib/animations';

export default function ContactPage() {
  return (
    <main className="pb-24">
      <section className="pt-28 pb-16 bg-ivory">
        <div className="container">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="space-y-6 text-center">
            <div className="glow-line mx-auto" />
            <h1 className="text-4xl md:text-5xl font-display font-semibold">Contact Senthil Diamonds</h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted">Reach out for custom creations, wholesale partnerships, or premium gemstone inquiries.</p>
          </motion.div>
        </div>
      </section>
      <section className="container mt-12">
        <ContactSection fullPage />
      </section>
    </main>
  );
}
