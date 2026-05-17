"use client";

import { motion } from 'framer-motion';
import ContactForm from './ContactForm';
import { fadeInUp, stagger } from '../../lib/animations';

const contactInfo = [
  { label: 'Phone', value: '0422-2393882 / 9486588740' },
  { label: 'Email', value: 'senthildiamonds.sd@gmail.com' },
  { label: 'Location', value: 'No 1007 A, Opposite Vasavi Hospital, Big Bazaar Street, Town Hall, Coimbatore - 641001' }
];

export default function ContactSection({ compact = false, fullPage = false }) {
  return (
    <section className={`${compact ? 'mt-20' : 'mt-16'} rounded-[2rem] border border-white/50 bg-[rgba(255,255,255,0.78)] p-8 shadow-glow backdrop-blur-xl md:p-12`}>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-white/90 to-ivory/90 p-8 shadow-soft">
        <img src="https://images.unsplash.com/photo-1757598147818-a8237ae46fdc?w=720&h=900&fit=crop&auto=format&q=75" alt="" className="absolute -right-24 -top-24 h-72 w-auto opacity-20 blur-sm" />
        <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-gold/15 blur-3xl" />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="relative z-10 grid gap-10 lg:grid-cols-2">
          <motion.div variants={fadeInUp} className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-gold">Get In Touch</p>
              <h2 className="mt-3 text-3xl font-display font-semibold text-charcoal md:text-4xl">Contact our jewellery specialists</h2>
              <p className="mt-4 max-w-xl text-base text-muted">Share your custom jewellery dreams, request gemstone quotes, or schedule a wholesale consultation with our team.</p>
            </div>
            <div className="space-y-4 rounded-[1.8rem] border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-lg">
              {contactInfo.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.32em] text-muted">{item.label}</p>
                  <p className="text-base font-medium text-charcoal">{item.value}</p>
                </div>
              ))}
            </div>
            <a href="https://wa.me/919486588740" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]">
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
          <motion.div variants={fadeInUp} className="space-y-6">
            <ContactForm compact={compact} />
          </motion.div>
        </motion.div>
      </div>
      {fullPage && (
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-10 overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-soft">
          <iframe
            title="Coimbatore Location"
            src="https://www.google.com/maps?q=No+1007+A,+Opposite+Vasavi+Hospital,+Big+Bazaar+Street,+Town+Hall,+Coimbatore&output=embed"
            className="h-96 w-full rounded-[1.5rem] border border-white/60"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      )}
    </section>
  );
}
