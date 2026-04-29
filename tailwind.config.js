/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary:  '#6C63FF',
        dark:     '#0F0F0F',
        surface:  '#1A1A2E',
        surface2: '#16213E',
        muted:    '#A0AEC0',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },

  theme: {
  extend: {
    keyframes: {
      'scroll-left': {
        '0%':   { transform: 'translateX(0)' },
        '100%': { transform: 'translateX(-50%)' },
      },
      'scroll-right': {
        '0%':   { transform: 'translateX(-50%)' },
        '100%': { transform: 'translateX(0)' },
      },
    },
    animation: {
      'scroll-left':  'scroll-left 28s linear infinite',
      'scroll-right': 'scroll-right 32s linear infinite',
    },
  },
},
  plugins: [],
}