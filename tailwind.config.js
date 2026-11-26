/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // iconic letterboxd green vibe, or neon gaming emerald
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          accent: '#00e054', // Letterboxd signature neon green
          orange: '#ff8000', // Letterboxd signature orange
          blue: '#40bcf4',   // Letterboxd signature blue
        },
        surface: {
          bg: '#14181c',       // Letterboxd deep dark background
          card: '#1c2228',     // Slightly lighter card container
          cardHover: '#242c34',
          border: '#2c3440',   // Classic Letterboxd subtle border
          muted: '#899aa9',    // Letterboxd text secondary
          dark: '#0f1215',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
