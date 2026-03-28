/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        roxo: {
          50:  '#f5f0ff',
          100: '#ede5ff',
          200: '#d8c9ff',
          300: '#ba9fff',
          400: '#9b6eff',
          500: '#7c3aed',
          600: '#5b21b6',
          700: '#4c1d95',
          800: '#3b1577',
          900: '#2e1065',
        },
        dourado: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f6c90e',
          500: '#d4a017',
          600: '#b07d0a',
          700: '#92650a',
          800: '#78520d',
          900: '#633f0f',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body:    ['Lato', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4a017 0%, #f6c90e 50%, #d4a017 100%)',
        'purple-gradient': 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #5b21b6 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
      },
    },
  },
  plugins: [],
}
