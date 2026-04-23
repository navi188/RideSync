/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08111f',
        mist: '#ebf1ff',
        accent: '#1d4ed8',
        signal: '#14b8a6',
        ember: '#f97316',
      },
      boxShadow: {
        panel: '0 20px 45px rgba(8, 17, 31, 0.15)',
      },
    },
  },
  plugins: [],
};
