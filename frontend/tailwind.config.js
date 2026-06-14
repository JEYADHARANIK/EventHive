/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9efff',
          200: '#b9e1ff',
          300: '#8eccff',
          400: '#57adff',
          500: '#2b8fff',
          600: '#146ef2',
          700: '#1358c6',
          800: '#164b9e',
          900: '#183f80',
        },
      },
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
