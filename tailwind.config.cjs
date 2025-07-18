/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#E91E63',
        'brand-primary-dark': '#D91A60',
        'brand-secondary': '#4A4A4A',
        'brand-accent': '#CCCCCC',
        'neutral-light': '#f8f9fa',
        'neutral-dark': '#333333',
      }
    },
  },
  plugins: [],
} 