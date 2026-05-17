const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'serif']
      },
      colors: {
        champagne: '#f4e7d8',
        ivory: '#fbf7f2',
        gold: '#b49a6c',
        charcoal: '#1c1a1a',
        pearl: '#e9e3db'
      },
      boxShadow: {
        glow: '0 20px 60px rgba(180, 154, 108, 0.18)',
        soft: '0 18px 40px rgba(28, 26, 26, 0.12)'
      }
    }
  },
  plugins: []
};
