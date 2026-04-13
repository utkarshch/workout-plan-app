/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0E1A',
        'bg-card': '#111827',
        'bg-card-hover': '#1a2235',
        'phase-1': '#3B82F6',
        'phase-2': '#8B5CF6',
        'phase-3': '#F97316',
        'phase-4': '#10B981',
        'phase-5': '#F43F5E',
        'muscle-chest': '#EF4444',
        'muscle-back': '#3B82F6',
        'muscle-legs': '#10B981',
        'muscle-core': '#F59E0B',
        'muscle-shoulders': '#8B5CF6',
        'muscle-glutes': '#EC4899',
        'muscle-triceps': '#06B6D4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
