/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./services.html",
    "./contacts.html",
    "./about.html",
    "./blog.html",
    "./blog-detail.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        accent: ['Helvetica Neue', 'sans-serif'],
      },
    }
  },
  plugins: [],
} 