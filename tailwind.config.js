/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#050505',
          soft: '#0a0a0a',
        },
        surface: {
          DEFAULT: '#111111',
          hover: '#1a1a1a',
        },
        accent: {
          DEFAULT: '#22d3ee',
          dim: 'rgba(34, 211, 238, 0.12)',
          glow: 'rgba(34, 211, 238, 0.25)',
        },
        muted: {
          DEFAULT: '#a3a3a3',
          dark: '#737373',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 12s ease infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'orb-1': 'orb-1 22s ease-in-out infinite alternate',
        'orb-2': 'orb-2 26s ease-in-out infinite alternate',
        'orb-3': 'orb-3 18s ease-in-out infinite alternate',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'orb-1': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(10%, 8%) scale(1.1)' },
        },
        'orb-2': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(-8%, -10%) scale(1.15)' },
        },
        'orb-3': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(-12%, 6%) scale(0.95)' },
        },
      },
      boxShadow: {
        'glow': '0 0 24px -4px rgba(34, 211, 238, 0.25)',
        'glow-sm': '0 0 12px -2px rgba(34, 211, 238, 0.2)',
      },
    },
  },
  plugins: [],
}
