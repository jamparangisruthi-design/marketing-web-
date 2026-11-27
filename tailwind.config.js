/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        market: {
          bg: '#070a10',
          card: '#0f1422',
          cardHover: '#161c2e',
          border: '#1f293d',
          accent: '#38bdf8',
          green: '#10b981',
          greenLight: '#34d399',
          greenBg: 'rgba(16, 185, 129, 0.12)',
          red: '#ef4444',
          redLight: '#f87171',
          redBg: 'rgba(239, 68, 68, 0.12)',
          gold: '#f59e0b',
          blue: '#3b82f6',
          purple: '#8b5cf6'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

