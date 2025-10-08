/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'urban-blue': '#1E3A8A',        // main blue from logo
        'urban-gold': '#FBBF24',        // yellow/gold text
        'urban-blue-dark': '#1E40AF',   // darker blue shade
        'urban-blue-light': '#3B82F6',  // lighter blue wave
        'urban-gold-dark': '#D97706',   // deeper yellow
        'urban-gold-light': '#FCD34D',  // lighter yellow
        'urban-maroon': '#800000',      // extra brand color
        'urban-maroon-dark': '#660000', // darker maroon
        'isano-blue': '#1E3A8A',        // main blue from logo
        'isano-gold': '#FBBF24',        // yellow/gold text
        'isano-blue-dark': '#1E40AF',   // darker blue shade
        'isano-blue-light': '#3B82F6',  // lighter blue wave
        'isano-gold-dark': '#D97706',   // deeper yellow
        'isano-gold-light': '#FCD34D',  // lighter yellow
        'isano-maroon': '#800000',      // extra brand color
        'isano-maroon-dark': '#660000', // darker maroon
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'indeterminate': 'indeterminate 1.2s linear infinite',
        'equalize': 'equalize 1.2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        indeterminate: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        equalize: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}