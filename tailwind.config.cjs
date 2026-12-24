/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f6f7f4',
          100: '#eaede5',
          200: '#d5dcce',
          300: '#b4c3aa',
          400: '#8ea682',
          500: '#6f8b62',
          600: '#546f48',
          700: '#415738',
          800: '#34452e',
          900: '#232f1f',
          950: '#141c12',
        },
        gold: {
          400: '#e5c378',
          500: '#c5a059',
          600: '#a68241',
        },
        earth: {
          50: '#faf9f6',
          100: '#f3efe8',
          200: '#e7e0d3',
          900: '#1c1b18',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
