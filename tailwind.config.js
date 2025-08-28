/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 50%)',
        accent: 'hsl(160, 60%, 45%)',
        bg: 'hsl(210, 36%, 97%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 36%, 15%)',
        'text-secondary': 'hsl(210, 36%, 45%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 36%, 15%, 0.1)',
        'focus': '0 0 0 3px hsla(160, 60%, 45%, 0.5)',
      },
      animation: {
        'fast': 'all 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        'base': 'all 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slow': 'all 400ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}