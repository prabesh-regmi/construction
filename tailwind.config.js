/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/**/*.js", "./assets/css/**/*.css"],
  theme: {
    extend: {
      fontFamily: {
        kanit: ["Kanit", "sans-serif"],
        lato: ["Lato", "sans-serif"],
      },
      colors: {
        brandBlue: "#00215B",
        brandGold: "#C3921C",
        brandGray: "#EBECEE",
        brandBorder: "#D8D8D8",
      },
    },
  },
  plugins: [],
};
