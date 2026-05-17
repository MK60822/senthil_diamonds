"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Real Stones', href: '/real-stones' },
  { label: 'Gold Ornaments', href: '/gold-ornaments' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`sticky top-0 z-50 backdrop-blur-xl ${scrolled ? 'border-b border-white/20 bg-white/80 shadow-soft' : 'bg-transparent'} `}
    >
      <div className="container flex items-center justify-between py-4 text-sm md:text-base">
        <Link href="/" className="font-display text-xl tracking-tight text-charcoal">
          <span className="text-gold">Senthil</span> Diamonds
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition text-charcoal hover:text-gold">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
