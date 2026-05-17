"use client";

import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import { fadeInUp } from '../../lib/animations';

export default function AboutPage() {
  return (
    <main className="pb-24">
      <section className="pt-28 pb-16 bg-ivory">
        <div className="container">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="space-y-6 text-center">
            <div className="glow-line mx-auto" />
            <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight">About Senthil Diamonds</h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted">A legacy brand in Coimbatore delivering real stones and handcrafted gold ornaments with premium manufacturing standards and wholesale support.</p>
          </motion.div>
        </div>
      </section>
      <section className="container mt-12">
        <AboutSection expanded />
      </section>
    </main>
  );
}
