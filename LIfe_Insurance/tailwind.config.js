/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3b82f6',
          DEFAULT: '#004b91', // SBI Life Blue
          dark: '#003366',
        },
        secondary: {
          light: '#fb923c',
          DEFAULT: '#f47b20', // SBI Life Orange
          dark: '#c2410c',
        },
        accent: {
          light: '#fde68a',
          DEFAULT: '#fbbf24',
          dark: '#b45309',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(0, 75, 145, 0.1), 0 2px 10px -2px rgba(0, 75, 145, 0.06)',
      }
    },
  },
  plugins: [],
}
