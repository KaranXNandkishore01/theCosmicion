/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#FFFFFF',
          dark: '#09090B',
        },
        surface: {
          light: '#F4F4F5',
          dark: '#141417',
        },
        ink: {
          light: '#09090B',
          dark: '#FAFAFA',
        },
        muted: {
          light: '#52525B',
          dark: '#A1A1AA',
        },
        accent: {
          red: '#DC2626',
          crimson: '#991B1B',
        },
      },
      fontFamily: {
        serif: ['Avenir', 'Montserrat', 'Corbel', '"URW Gothic"', 'source-sans-pro', 'sans-serif'],
        sans: ['Avenir', 'Montserrat', 'Corbel', '"URW Gothic"', 'source-sans-pro', 'sans-serif'],
      },
      boxShadow: {
        gallery: '0 22px 55px -15px rgba(9, 9, 11, 0.16)',
        'gallery-dark': '0 22px 55px -15px rgba(220, 38, 38, 0.14)',
      },
    },
  },
  plugins: [],
};
