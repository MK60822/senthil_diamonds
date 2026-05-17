"use client";

import { motion } from 'framer-motion';
import ProcessCard from '../components/ProcessCard';
import { fadeInUp, stagger } from '../../lib/animations';

const workflow = [
  { step: 'Design Consultation', detail: 'Premium concept development for custom and wholesale collections.' },
  { step: 'Stone Selection', detail: 'Expert curation of authentic gemstones and quality diamonds.' },
  { step: 'Crafting & Assembly', detail: 'Fine handcrafting with precision, polish, and expert finishing.' },
  { step: 'Quality Assurance', detail: 'Premium inspection for durability, shine, and elegant perfection.' },
  { step: 'Packaging & Delivery', detail: 'Luxury packaging with dependable delivery for retail partners.' }
];

export default function ManufacturingPage() {
  return (
    <main className="pb-24">
      <section className="relative overflow-hidden pt-28 pb-20 bg-[radial-gradient(circle_at_top,_rgba(180,154,108,0.16),_transparent_30%),_linear-gradient(180deg,_#fcf7f3,_#f5ece5)]">
        <div className="container">
          <div className="space-y-5 text-center">
            <div className="glow-line mx-auto" />
            <h1 className="text-4xl md:text-5xl font-display font-semibold">Manufacturing Excellence</h1>
            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted">From handcrafted precision to bulk order support, our manufacturing process is designed for premium quality and wholesale reliability.</p>
          </div>
        </div>
      </section>
      <section className="container mt-16">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-8 lg:grid-cols-2">
          {workflow.map((item, index) => (
            <motion.div key={item.step} variants={fadeInUp} transition={{ delay: index * 0.08 }}>
              <ProcessCard item={item} index={index + 1} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
