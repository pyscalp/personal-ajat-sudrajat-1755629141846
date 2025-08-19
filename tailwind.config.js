/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // A nice blue for primary actions
        secondary: '#6b7280', // Gray for secondary text/elements
        accent: '#facc15', // A touch of yellow for highlights
        dark: '#1f2937', // Dark gray for text/background
        light: '#f9fafb', // Light gray for backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif font
        serif: ['Merriweather', 'serif'], // Optional serif for headings
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}