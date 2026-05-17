"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(180,154,108,0.15),_transparent_26%),linear-gradient(180deg,_rgba(255,255,255,0.18),transparent)]" />
      <div className="absolute inset-x-0 top-20 h-96 bg-[radial-gradient(circle,_rgba(180,154,108,0.16),transparent_56%)] blur-3xl" />
      <div className="container relative flex min-h-[72vh] flex-col justify-center overflow-hidden">
        <div className="absolute -right-16 top-12 h-40 w-40 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute left-4 top-48 h-24 w-24 rounded-full bg-ivory/70 blur-2xl" />
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] items-center">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-white/70 px-4 py-2 text-sm uppercase tracking-[0.28em] text-gold shadow-glow backdrop-blur-sm">
              Crafted in Coimbatore
            </div>
            <div className="space-y-6">
              <p className="font-accent italic text-3xl md:text-4xl leading-none gold-text tracking-wide">Luxury Within Reach.</p>
              <h1 className="text-4xl font-display font-semibold leading-tight text-charcoal md:text-6xl lg:text-7xl">
                Crafting <span className="gold-text shimmer-text">Timeless Elegance</span> in Gold and Precious Stones
              </h1>
              <p className="font-accent italic text-2xl md:text-3xl text-charcoal/90">
                Premium Craftsmanship. <span className="gold-text">Honest Pricing.</span>
              </p>
              <p className="max-w-xl text-base md:text-lg text-muted">Experience premium craftsmanship, authentic gemstones, and tailor-made gold ornaments from Senthil Diamonds and Jewellers.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/real-stones" className="inline-flex items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-black/95">
                Explore Collections
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-white/90 px-6 py-3 text-sm font-medium text-charcoal transition hover:-translate-y-0.5 hover:bg-gold/10">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_rgba(255,255,255,0.25)_65%)] p-6 shadow-glow backdrop-blur-lg">
            <div className="absolute inset-0 rounded-[2rem] border border-white/90" />
            <img src="https://images.unsplash.com/photo-1758995116106-113264be5365?w=1200&h=720&fit=crop&auto=format&q=80" alt="Cinematic luxury jewellery" className="absolute inset-0 h-full w-full rounded-[2rem] object-cover opacity-95" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/40 bg-[#f7eee6cc] p-8 shadow-soft backdrop-blur-xl">
              <div className="grid gap-4">
                {['Ruby', 'Pearl', 'Diamond'].map((gem, index) => (
                  <motion.div key={gem} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.12, duration: 0.9 }} className="flex items-center gap-4 rounded-3xl border border-white/70 bg-white/70 p-4 shadow-soft">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-charcoal/5 text-lg font-semibold text-charcoal">{gem[0]}</div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-muted">Gemstone</p>
                      <p className="text-base font-semibold text-charcoal">{gem}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
