/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f3f6ff',
          100: '#e6edff',
          200: '#c6d5ff',
          300: '#9fb6ff',
          400: '#708dff',
          500: '#4b6bff',
          600: '#384fe6',
          700: '#2e3ec0',
          800: '#273597',
          900: '#222e79'
        }
      },
      boxShadow: {
        soft: '0 6px 20px rgba(0,0,0,0.06)'
      }
    }
  },
  plugins: []
}
