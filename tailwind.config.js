/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        scrollbarTrack: '#000',
        scrollbarThumb: '#333',
        scrollbarThumbHover: '#555',
      },
    },
  },
  plugins: [],
}

