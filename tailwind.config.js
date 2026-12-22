/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F3',
        surface: '#FFFFFF',
        champagne: {
          DEFAULT: '#C6A66B',
          light: '#DFC99D',
          dark: '#7A6030',
          deep: '#634D24',
        },
        charcoal: {
          DEFAULT: '#292929',
          muted: '#57534A',
          soft: '#6E695E',
        },
        beige: {
          DEFAULT: '#EDE5D8',
          soft: '#F4EFE6',
          border: '#E1D7C6',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.18em',
        editorial: '0.12em',
      },
      boxShadow: {
        soft: '0 12px 40px -16px rgba(41, 41, 41, 0.08)',
        card: '0 6px 24px -12px rgba(41, 41, 41, 0.07)',
        hover: '0 18px 42px -18px rgba(41, 41, 41, 0.14)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
