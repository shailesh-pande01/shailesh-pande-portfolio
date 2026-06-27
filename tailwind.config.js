/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#2563eb', // blue-600
        darkBg: '#0f172a', // slate-900
        darkCard: '#1e293b', // slate-800
      }
    },
  },
  plugins: [],
}
