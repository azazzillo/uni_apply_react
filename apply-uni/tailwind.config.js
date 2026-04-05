/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: "#10b981", // ярко-зелёный — твой основной акцент
      },
    },
  },
  plugins: [],
};