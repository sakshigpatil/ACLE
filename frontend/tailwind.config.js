/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(148, 163, 184, 0.1), 0 20px 60px rgba(2, 6, 23, 0.45)',
      },
    },
  },
  plugins: [],
};
