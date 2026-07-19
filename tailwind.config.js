/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0B1026",
        nebula: "#161B33",
        stardust: "#F2A65A",
        comet: "#8CA6DB",
        ember: "#E85D4E",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};
