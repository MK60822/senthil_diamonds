"use client";

import { useState } from 'react';

export default function ContactForm({ compact = false }) {
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Thank you! Your message is ready to be sent.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${compact ? 'text-sm' : ''}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Name
          <input value={formData.name} onChange={handleChange} name="name" required className="mt-2 w-full rounded-3xl border border-white/70 bg-ivory/90 px-4 py-3 text-base text-charcoal shadow-soft outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20" />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input value={formData.email} onChange={handleChange} name="email" type="email" required className="mt-2 w-full rounded-3xl border border-white/70 bg-ivory/90 px-4 py-3 text-base text-charcoal shadow-soft outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20" />
        </label>
      </div>
      <label className="block text-sm text-muted">
        Message
        <textarea value={formData.message} onChange={handleChange} name="message" rows={5} required className="mt-2 w-full rounded-[1.5rem] border border-white/70 bg-ivory/90 px-4 py-4 text-base text-charcoal shadow-soft outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20" />
      </label>
      <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/90">
        Send Message
      </button>
      {status && <p className="text-sm text-gold">{status}</p>}
    </form>
  );
}
