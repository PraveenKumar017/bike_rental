/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#101114",
        secondary: "#1B1D22",
        accent: "#F5A623",
        foreground: "#FFFFFF",
        muted: "#A7A9AF",
        card: "#22252B",
        success: "#27AE60",
        error: "#E74C3C",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Sora", "Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
