/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#030303',
        surface: {
          DEFAULT: '#0a0a0a',
          card: '#111111',
          hover: '#171717',
          border: '#222222',
          light: '#2a2a2a'
        },
        electric: {
          DEFAULT: '#00d2ff',
          glow: '#00f0ff',
          deep: '#0070f3',
          dark: '#03459c'
        },
        slot: {
          available: '#22c55e',
          booked: '#ef4444',
          selected: '#00d2ff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-electric': '0 0 25px -3px rgba(0, 210, 255, 0.45), 0 0 10px -2px rgba(0, 210, 255, 0.25)',
        'glow-green': '0 0 25px -3px rgba(34, 197, 94, 0.4), 0 0 10px -2px rgba(34, 197, 94, 0.2)',
        'glow-red': '0 0 20px -3px rgba(239, 68, 68, 0.35)',
        'card-subtle': '0 8px 30px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
