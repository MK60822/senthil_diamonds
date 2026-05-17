"use client";

import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { fadeInUp, stagger } from '../../lib/animations';

const categories = [
  { title: 'Gold Chains', key: 'chains', description: 'Elegant chain work for daily luxury and bridal styles.' },
  { title: 'Rings', key: 'rings', description: 'Statement and minimalist gold ring collections with shine.' },
  { title: 'Bangles', key: 'bangles', description: 'Polished gold bangles and designer sets for every celebration.' },
  { title: 'Bridal Collections', key: 'bridal', description: 'Luxurious bridal jewellery designed for unforgettable weddings.' },
  { title: 'Temple Jewellery', key: 'temple', description: 'Traditional temple pieces with authentic craftsmanship.' },
  { title: 'Custom Designs', key: 'custom', description: 'Made-to-order bespoke jewellery for refined patrons.' }
];

export default function GoldOrnamentsPage() {
  return (
    <main className="pb-24">
      <section className="relative overflow-hidden pt-28 pb-20 bg-[radial-gradient(circle_at_top,_rgba(180,154,108,0.14),_transparent_36%),_linear-gradient(180deg,_#fff9f1,_#f7efe2)]">
        <div className="container">
          <div className="space-y-5 text-center">
            <div className="glow-line mx-auto" />
            <h1 className="text-4xl md:text-5xl font-display font-semibold">Gold Ornament Collections</h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted">Discover premium gold designs crafted with precision, luxury finishes, and polished elegance for every occasion.</p>
          </div>
        </div>
      </section>
      <section className="container mt-16 relative">
        <div className="absolute -top-12 right-0 h-32 w-32 rounded-full bg-gold/20 blur-3xl" />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div key={category.key} variants={fadeInUp} transition={{ delay: index * 0.08 }}>
              <ProductCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
