/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        aqua: "#00BCD4",
        black: "#1A1A1A",
      },
      boxShadow: {
        soft3d: "0 20px 35px -18px rgba(23, 162, 184, 0.45)",
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
