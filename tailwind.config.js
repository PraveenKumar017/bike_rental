/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--bg-main-rgb) / <alpha-value>)",
        secondary: "rgb(var(--bg-subtle-rgb) / <alpha-value>)",
        accent: "rgb(var(--cta-primary-rgb) / <alpha-value>)",
        brand: "rgb(var(--brand-primary-rgb) / <alpha-value>)",
        cta: "rgb(var(--cta-primary-rgb) / <alpha-value>)",
        foreground: "rgb(var(--text-primary-rgb) / <alpha-value>)",
        muted: "rgb(var(--text-muted-rgb) / <alpha-value>)",
        card: "rgb(var(--bg-surface-rgb) / <alpha-value>)",
        border: "rgb(var(--border-light-rgb) / <alpha-value>)",
        success: "rgb(var(--accent-secondary-rgb) / <alpha-value>)",
        error: "#DC2626",
      },
      borderColor: {
        DEFAULT: "rgb(var(--border-light-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Sora", "Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
