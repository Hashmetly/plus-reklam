/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0D47A1',
        'brand-yellow': '#FFC107',
        'neutral-light': '#F5F5F5',
        'neutral-dark': '#212121',
      }
    },
  },
  plugins: [],
} 