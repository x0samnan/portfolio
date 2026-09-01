/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Onyx Cyber System — pure zinc-blacks, no blue tint
        onyx: {
          DEFAULT: '#030303',
          soft: '#09090b',
          surface: '#121212',
          raised: '#18181b',
        },
        // legacy aliases (bg / bg-soft) kept for older components
        bg: {
          DEFAULT: '#030303',
          soft: '#09090b',
        },
        surface: {
          DEFAULT: '#121212',
          hover: '#18181b',
        },
        accent: {
          DEFAULT: '#00f0ff',
          dim: 'rgba(0, 240, 255, 0.12)',
          glow: 'rgba(0, 240, 255, 0.35)',
        },
        signal: '#28C840',   // terminal "online" green
        amber: '#f59e0b',    // sparse highlight (current role, warnings)
        cream: {
          DEFAULT: '#ffffff',
          dim: '#e5e7eb',
        },
        muted: {
          DEFAULT: '#a1a1aa',
          dark: '#71717a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'gradient-x': 'gradient-x 12s ease infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'orb-1': 'orb-1 22s ease-in-out infinite alternate',
        'orb-2': 'orb-2 26s ease-in-out infinite alternate',
        // Motion shell additions (marquee)
        'marquee': 'marquee var(--marquee-duration, 30s) linear infinite',
        'marquee-reverse': 'marquee-reverse var(--marquee-duration, 30s) linear infinite',
        'blink': 'blink 1.1s step-end infinite',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        'glow': '0 0 24px -4px rgba(0, 240, 255, 0.28)',
        'glow-sm': '0 0 12px -2px rgba(0, 240, 255, 0.2)',
      },
    },
  },
  plugins: [],
}
