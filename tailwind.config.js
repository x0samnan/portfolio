/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep obsidian void base
        bg: {
          DEFAULT: '#07090e',
          soft: '#0e111a',
        },
        surface: {
          DEFAULT: '#141724',
          hover: '#1c2236',
        },
        // Electric Cyan & Violet Accents
        accent: {
          DEFAULT: '#00f2fe',
          soft: '#4facfe',
          secondary: '#7928ca',
          lime: '#38ef7d',
          dim: 'rgba(0, 242, 254, 0.15)',
          glow: 'rgba(0, 242, 254, 0.35)',
        },
        // Off-white text + muted slate
        cream: {
          DEFAULT: '#f8fafc',
          dim: '#cbd5e1',
        },
        muted: {
          DEFAULT: '#94a3b8',
          dark: '#64748b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'gradient-x': 'gradient-x 12s ease infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'orb-1': 'orb-1 22s ease-in-out infinite alternate',
        'orb-2': 'orb-2 26s ease-in-out infinite alternate',
        'orb-3': 'orb-3 18s ease-in-out infinite alternate',
        // Motion shell additions (marquee / grain)
        'marquee': 'marquee var(--marquee-duration, 30s) linear infinite',
        'marquee-reverse': 'marquee-reverse var(--marquee-duration, 30s) linear infinite',
        'grain': 'grain 8s steps(10) infinite',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
      },
      boxShadow: {
        'glow': '0 0 24px -4px rgba(232, 161, 92, 0.28)',
        'glow-sm': '0 0 12px -2px rgba(232, 161, 92, 0.2)',
      },
    },
  },
  plugins: [],
}
