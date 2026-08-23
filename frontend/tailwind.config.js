/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          bg: "#0f1115",
          panel: "#161922",
          panelAlt: "#1d212c",
          border: "#2a2f3d",
          text: "#e6e8ee",
          muted: "#8a90a2"
        },
        accent: {
          DEFAULT: "#5b8def",
          hover: "#4a78d8",
          soft: "#243252"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      borderRadius: {
        xl2: "1.1rem"
      }
    }
  },
  plugins: []
};
