/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        ink: '#111111',
        paper: '#F5F5F3',
        brand: '#22E556',
        'brand-dark': '#18C445',
      },
      boxShadow: {
        hard: '4px 4px 0px #111111',
        'hard-sm': '2px 2px 0px #111111',
        'hard-lg': '6px 6px 0px #111111',
      },
    },
  },
  plugins: [],
}
