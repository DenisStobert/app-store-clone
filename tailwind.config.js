/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'arial', 'sans-serif'],
      },
      colors: {
        ios: {
          blue: '#007AFF',
          gray: '#8E8E93',
          light: '#F2F2F7',
          dark: '#1C1C1E',
          black: '#000000',
          divider: 'rgba(60, 60, 67, 0.29)',
        }
      },
      boxShadow: {
        'ios-btn': '0 0 15px rgba(0, 122, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
