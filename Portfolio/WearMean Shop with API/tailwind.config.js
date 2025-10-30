/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins']
      },
      colors: {
        primary: ['#1D80A6'],
        headingColor: ['#333333']
      },
      backgroundColor: {
        primary: ['#1D80A6']
      }
    },
  },
  plugins: [],
}