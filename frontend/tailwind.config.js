/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a111a',
          800: '#1a2332',
          700: '#2a3f5f',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
        rose: {
          500: '#f43f5e',
        },
      },
      backgroundColor: {
        glass: 'rgba(10, 17, 26, 0.8)',
      },
      borderColor: {
        cyan: {
          500: 'rgba(6, 182, 212, 0.2)',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
