/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: '#002B49',
          navy: '#0A192F',
          gold: '#C59B27',
          saffron: '#FF9933',
          green: '#138808',
          ash: '#F4F6F9',
          border: '#E2E8F0',
          darkBg: '#0b1329',
          cardDark: '#111c38'
        }
      }
    },
  },
  plugins: [],
}
