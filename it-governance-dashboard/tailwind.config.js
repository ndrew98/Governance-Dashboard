/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00bfae", // MiLife Ghana Teal/Aqua
        secondary: "#14213d", // MiLife Ghana Navy Blue
        accent: "#e63946", // MiLife Ghana Red
      },
    },
  },
  plugins: [],
};
