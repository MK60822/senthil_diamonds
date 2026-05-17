import './globals.css';
import { Cormorant_Garamond, Playfair_Display, Poppins } from 'next/font/google';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-accent', display: 'swap' });

export const metadata = {
  title: 'Senthil Diamonds and Jewellers',
  description: 'Luxury jewellery brand specializing in real stones, gold ornaments, and custom manufacturing from Coimbatore.',
  openGraph: {
    title: 'Senthil Diamonds and Jewellers',
    description: 'Crafting timeless elegance in gold and precious stones with premium manufacturing.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${poppins.variable} ${cormorant.variable} bg-ivory text-charcoal`}>
        <div className="app-shell">
          <Navbar />
          {children}
          <Footer />
          <CursorGlow />
        </div>
      </body>
    </html>
  );
}
