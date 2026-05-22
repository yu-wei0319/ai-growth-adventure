/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9333ea',
        'primary-light': '#c084fc',
        secondary: '#ec4899',
        'secondary-light': '#f472b6',
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
        'gradient-light': 'linear-gradient(135deg, #e9d5ff 0%, #fbcfe8 100%)',
      },
    },
  },
  plugins: [],
}
