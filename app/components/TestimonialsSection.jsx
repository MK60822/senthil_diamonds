"use client";

import { motion } from 'framer-motion';
import { fadeInUp, stagger } from '../../lib/animations';

const testimonials = [
  { name: 'Mrs. Lakshmi', review: 'The gemstone quality and polished gold finish surpassed every expectation. Senthil Diamonds is truly premium.', title: 'Jewellery Retailer' },
  { name: 'Mr. Kumar', review: 'Our custom bridal orders were handled with care, delivered on time, and beautifully packaged.', title: 'Bridal Client' },
  { name: 'Anjali', review: 'Elegant designs and excellent customer service. The craftsmanship feels luxurious and refined.', title: 'Private Collector' }
];

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[rgba(255,255,255,0.74)] p-8 shadow-glow backdrop-blur-xl md:p-12">
      <img src="https://images.unsplash.com/photo-1679973298744-22e30ebdac21?w=1600&h=900&fit=crop&auto=format&q=70" alt="" className="absolute inset-0 h-full w-full rounded-[2rem] object-cover opacity-20" />
      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-gold">Testimonials</p>
          <h2 className="text-3xl font-display font-semibold text-charcoal md:text-4xl">What our clients say about our luxury craftsmanship.</h2>
          <p className="max-w-2xl text-base text-muted">Trusted by retailers, bridal clients, and collectors for authentic gemstones and elegant gold jewellery.</p>
        </div>
        <div className="rounded-3xl border border-white/80 bg-ivory/90 px-6 py-4 text-sm text-muted shadow-soft">
          <p className="font-semibold text-charcoal">“Design, quality, and delivery were flawless. Every piece feels like a luxury heirloom.”</p>
        </div>
      </div>
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div key={item.name} variants={fadeInUp} transition={{ delay: index * 0.08 }} className="glass-card rounded-[1.8rem] p-6">
            <p className="text-base text-charcoal">“{item.review}”</p>
            <div className="mt-6 border-t border-white/70 pt-4">
              <p className="font-semibold text-charcoal">{item.name}</p>
              <p className="text-sm uppercase tracking-[0.28em] text-muted">{item.title}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
