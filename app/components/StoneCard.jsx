"use client";

import { motion } from 'framer-motion';

const gemstoneImages = {
  ruby: 'https://images.unsplash.com/photo-1761754642919-207d8dd8d1e2?w=600&h=600&fit=crop&auto=format&q=80',
  emerald: 'https://images.unsplash.com/photo-1731929315875-3ab60c006577?w=600&h=600&fit=crop&auto=format&q=80',
  sapphire: 'https://images.unsplash.com/photo-1613843351058-1dd06fda7c02?w=600&h=600&fit=crop&auto=format&q=80',
  coral: 'https://images.unsplash.com/photo-1705112588959-e192bb371eac?w=600&h=600&fit=crop&auto=format&q=80',
  pearl: 'https://images.unsplash.com/photo-1595345705177-ffe090eb0784?w=600&h=600&fit=crop&auto=format&q=80',
  diamond: 'https://images.unsplash.com/photo-1694868035548-94536187af3f?w=600&h=600&fit=crop&auto=format&q=80',
  'cats-eye': 'https://images.unsplash.com/photo-1755775905178-de293fa74796?w=600&h=600&fit=crop&auto=format&q=80'
};

export default function StoneCard({ gemstone }) {
  return (
    <motion.div whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-glow transition duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-white/0 to-transparent opacity-70" />
      <div className="relative rounded-[1.8rem] border border-white/70 bg-[#f8f0ea] p-6 shadow-soft">
        <div className="relative h-40 overflow-hidden rounded-[1.6rem] border border-white/60 bg-[#f3e4d8]">
          <img src={gemstoneImages[gemstone.key]} alt={`${gemstone.name} premium gemstone`} className="h-full w-full object-cover" />
        </div>
        <div className="mt-6 space-y-3">
          <p className="text-sm uppercase tracking-[0.36em] text-gold">{gemstone.name}</p>
          <p className="text-base text-muted">{gemstone.description}</p>
        </div>
      </div>
    </motion.div>
  );
}
