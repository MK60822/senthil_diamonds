"use client";

import { motion } from 'framer-motion';
import StoneCard from '../components/StoneCard';
import { fadeInUp, stagger } from '../../lib/animations';

const gemstones = [
  { name: 'Ruby', key: 'ruby', description: 'Royal red gemstones for bold heirloom jewellery.' },
  { name: 'Emerald', key: 'emerald', description: 'Deep green stones crafted for timeless elegance.' },
  { name: 'Sapphire', key: 'sapphire', description: 'Royal blue brilliance designed for luxury pieces.' },
  { name: 'Coral', key: 'coral', description: 'Warm coral gems with graceful artisanal polish.' },
  { name: 'Pearl', key: 'pearl', description: 'Luminous pearls for bridal and premium collections.' },
  { name: 'Diamond', key: 'diamond', description: 'Pristine diamonds with flawless luxury radiance.' },
  { name: 'Cat’s Eye', key: 'cats-eye', description: 'Mystic cat’s eye stones with refined sheen and depth.' }
];

export default function RealStonesPage() {
  return (
    <main className="pb-24">
      <section className="relative overflow-hidden pt-28 pb-20 bg-[radial-gradient(circle_at_top,_rgba(180,154,108,0.14),_transparent_40%),_linear-gradient(180deg,_#fbf7f2,_#fcf8f4)]">
        <div className="container">
          <div className="space-y-5 text-center">
            <div className="glow-line mx-auto" />
            <h1 className="text-4xl md:text-5xl font-display font-semibold">Real Gemstones Curated for Fine Jewellery</h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted">Explore our premium collection of ethically sourced stones and signature gemstone designs that elevate every luxury creation.</p>
          </div>
        </div>
      </section>
      <section className="container mt-16">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {gemstones.map((stone, index) => (
            <motion.div key={stone.key} variants={fadeInUp} transition={{ delay: index * 0.08 }}>
              <StoneCard gemstone={stone} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
