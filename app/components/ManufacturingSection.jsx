"use client";

import { motion } from 'framer-motion';
import ProcessCard from './ProcessCard';
import { fadeInUp, stagger } from '../../lib/animations';

const points = [
  { title: 'Handcrafted Precision', detail: 'Artisans shape each ornament with attention to finish and luxury details.' },
  { title: 'Real Stone Expertise', detail: 'Gemstones are graded and set with meticulous care for lasting shine.' },
  { title: 'Bulk Order Handling', detail: 'Reliable production for wholesale partners and retail collections.' },
  { title: 'Custom Manufacturing', detail: 'Bespoke jewellery made to exact brand and customer specifications.' }
];

export default function ManufacturingSection() {
  return (
    <section id="manufacturing" className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-[rgba(255,255,255,0.72)] p-8 shadow-glow backdrop-blur-xl md:p-12">
      <img src="https://images.unsplash.com/photo-1777107509014-e3eaea7981bc?w=900&h=1200&fit=crop&auto=format&q=75" alt="" className="absolute -right-20 top-1/2 -translate-y-1/2 h-96 w-auto opacity-25 blur-sm" />
      <div className="absolute -left-10 bottom-20 h-44 w-44 rounded-full bg-gold/10 blur-3xl" />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="relative z-10">
        <motion.div variants={fadeInUp} className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gold">Manufacturing Excellence</p>
          <h2 className="text-3xl font-display font-semibold text-charcoal md:text-4xl">Premium jewellery workflow for high-value productions.</h2>
          <p className="mx-auto max-w-3xl text-base text-muted">From concept to luxury packaging, our manufacturing process is designed to make every piece feel exceptional.</p>
        </motion.div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {points.map((item, index) => (
            <motion.div key={item.title} variants={fadeInUp} transition={{ delay: index * 0.08 }}>
              <ProcessCard item={{ step: item.title, detail: item.detail }} index={index + 1} compact />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
