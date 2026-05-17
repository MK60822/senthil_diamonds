"use client";

import { motion } from 'framer-motion';

const ornamentImages = {
  chains: 'https://images.unsplash.com/photo-1625908733875-efa9c75c084d?w=600&h=600&fit=crop&auto=format&q=80',
  rings: 'https://images.unsplash.com/photo-1754078040303-ecf2272a19f5?w=600&h=600&fit=crop&auto=format&q=80',
  bangles: 'https://images.unsplash.com/photo-1758995119744-6454f091303f?w=600&h=600&fit=crop&auto=format&q=80',
  bridal: 'https://images.unsplash.com/photo-1757598147818-a8237ae46fdc?w=600&h=600&fit=crop&auto=format&q=80',
  temple: 'https://images.unsplash.com/photo-1574397188309-e83dfe918ecb?w=600&h=600&fit=crop&auto=format&q=80',
  custom: 'https://images.unsplash.com/photo-1758995115437-7547c7e6500d?w=600&h=600&fit=crop&auto=format&q=80'
};

export default function ProductCard({ category }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/90 p-7 shadow-soft transition duration-500">
      <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.8rem] border border-white/70 bg-[#fbf4ed] p-7 shadow-glow">
        <div className="relative mb-6 h-36 overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-gold/15 via-white/80 to-transparent shadow-soft">
          <img src={ornamentImages[category.key]} alt={`${category.title} showcase`} className="h-full w-full object-cover opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff6e6]/70 via-transparent to-transparent" />
          <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.32em] text-muted">Premium</div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-charcoal">{category.title}</h3>
          <p className="text-base text-muted">{category.description}</p>
        </div>
      </div>
    </motion.div>
  );
}
