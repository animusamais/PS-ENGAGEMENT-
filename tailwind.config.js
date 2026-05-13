/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#4A0E1A',
        'burgundy-deep': '#2E0810',
        'near-black': '#0D0D0D',
        gold: '#C9A84C',
        'gold-bright': '#E5C870',
        ivory: '#F5ECD7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.25em',
      },
    },
  },
  plugins: [],
};
