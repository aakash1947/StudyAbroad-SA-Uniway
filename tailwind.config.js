/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#123D73',
          navyDark: '#0A2748',
          gold: '#C9A24F',
          goldSoft: '#E9D7AD',
          mist: '#EEF3F8',
          slate: '#5C6F85',
          ink: '#0F1724',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        soft: '0 22px 60px rgba(15, 23, 36, 0.08)',
        lift: '0 24px 50px rgba(18, 61, 115, 0.16)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(201,162,79,0.18), transparent 34%), radial-gradient(circle at top right, rgba(18,61,115,0.18), transparent 32%)',
        'navy-fade': 'linear-gradient(135deg, rgba(10,39,72,0.98), rgba(18,61,115,0.88))',
      },
    },
  },
  plugins: [],
};
