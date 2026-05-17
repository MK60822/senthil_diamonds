"use client";

import { motion } from 'framer-motion';
import { fadeInUp, stagger } from '../../lib/animations';

const cards = [
  { title: 'Authentic Craftsmanship', detail: 'Real stone expertise with handcrafted gold ornaments that honor heritage and luxury.' },
  { title: 'Trusted Wholesale Partner', detail: 'Support for jewellery retailers and bulk orders with premium production timelines.' },
  { title: 'Years of Excellence', detail: 'Serving Coimbatore and beyond with decades of trusted jewellery manufacturing experience.' }
];

export default function AboutSection({ expanded = false }) {
  return (
    <section id="about" className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-[rgba(255,255,255,0.74)] p-8 shadow-glow backdrop-blur-xl md:p-12">
      <img src="https://images.unsplash.com/photo-1758995116106-113264be5365?w=1600&h=900&fit=crop&auto=format&q=70" alt="" className="absolute inset-0 h-full w-full rounded-[2rem] object-cover opacity-25" />
      <div className="absolute -right-10 top-14 h-36 w-36 rounded-full bg-gold/15 blur-3xl" />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="relative z-10">
        <motion.div variants={fadeInUp} className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-gold">About Us</p>
          <h2 className="text-3xl font-display font-semibold text-charcoal md:text-4xl">Elegant jewellery made with real stones, quality gold, and premium craftsmanship.</h2>
          <p className="max-w-3xl text-base text-muted">Senthil Diamonds and Jewellers blends authentic gemstone curation and skilled gold ornament manufacturing to create luxurious, trustworthy collections for retail partners and customers alike.</p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.div key={card.title} variants={fadeInUp} transition={{ delay: index * 0.1 }} className="glass-card rounded-[1.8rem] p-6">
              <p className="text-sm uppercase tracking-[0.32em] text-gold">{card.title}</p>
              <p className="mt-4 text-base text-muted">{card.detail}</p>
            </motion.div>
          ))}
        </div>
        {expanded && (
          <motion.div variants={fadeInUp} transition={{ delay: 0.35 }} className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="glass-card rounded-[1.8rem] p-8">
              <h3 className="text-xl font-semibold text-charcoal">Wholesale & Retail Support</h3>
              <p className="mt-4 text-muted">We offer personalized manufacturing runs, custom orders, and partner support for jewellery showrooms and designers.</p>
            </div>
            <div className="glass-card rounded-[1.8rem] p-8">
              <h3 className="text-xl font-semibold text-charcoal">Stone to Shine Assurance</h3>
              <p className="mt-4 text-muted">Every gemstone is selected for authenticity and brilliance, then matched to gold ornaments with refined finishing.</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
