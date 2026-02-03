/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neuro: {
          50: '#f0f4ff',
          100: '#d9e2ff',
          500: '#3b82f6',
          600: '#2563eb',
          900: '#1e3a8a',
        },
        sidebar: '#0f172a',
        canvas: '#1e293b',
      }
    },
  },
  plugins: [],
}
