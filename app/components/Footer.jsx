import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Real Stones', href: '/real-stones' },
  { label: 'Gold Ornaments', href: '/gold-ornaments' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Contact', href: '/contact' }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/30 bg-[#fffaf4] py-12">
      <div className="container grid gap-10 md:grid-cols-[1.2fr,0.8fr,1fr]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-gold">Senthil Diamonds</p>
          <h2 className="text-2xl font-display font-semibold text-charcoal">Luxury jewellery and real stone manufacturing.</h2>
          <p className="max-w-md text-sm text-muted">No 1007 A, Opposite Vasavi Hospital, Big Bazaar Street, Town Hall, Coimbatore - 641001, Tamil Nadu.</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-gold">Navigation</p>
          <div className="mt-6 flex flex-col gap-3 text-sm text-charcoal/80">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-charcoal">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-gold">Connect</p>
          <div className="mt-6 space-y-3 text-sm text-muted">
            <p>Phone: 0422-2393882 / 9486588740</p>
            <p>Email: senthildiamonds.sd@gmail.com</p>
            <div className="flex items-center gap-3 pt-3 text-xl text-charcoal">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">F</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">I</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">L</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-10 border-t border-white/40 pt-6 text-center text-sm text-muted">
        © 2026 Senthil Diamonds and Jewellers. Crafted with elegance for premium jewellery brands.
      </div>
    </footer>
  );
}
