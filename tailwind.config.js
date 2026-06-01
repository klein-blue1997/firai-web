/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#eef8f1',
          100: '#d8f0de',
          200: '#b5dfc1',
          300: '#86c89a',
          400: '#54aa70',
          500: '#318d50',
          600: '#23723f',
          700: '#1e5b35',
          800: '#1a492e',
          900: '#173d28'
        }
      },
      boxShadow: {
        soft: '0 18px 45px rgba(20, 65, 43, 0.12)'
      }
    },
  },
  plugins: [],
};
