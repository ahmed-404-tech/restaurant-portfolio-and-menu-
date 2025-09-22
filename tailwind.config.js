/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    colors: {
      bg: "#FFFFFF",
      "bg-200": "#f5f5f5",
      "bg-300": "#cccccc",
      primary: "#CDA45E",
      "primary-200": "#ae8843",
      "primary-300": "#684a03",
      accent: "#4C4C4C",
      text: "#4C4C4C",
      "text-200": "#787878"
    }
  },
  plugins: [],
}