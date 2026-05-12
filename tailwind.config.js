/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          900: "#0a1628",
          800: "#0d1929",
          700: "#112036",
        },
        sky: {
          accent: "#4dabf7",
          light: "#74c0fc",
        },
        amber: {
          accent: "#ffd43b",
        },
        muted: {
          DEFAULT: "#6a7282",
          soft: "#99a1af",
          strong: "#d1d5dc",
        },
      },
      borderRadius: {
        card: "10px",
        input: "8px",
      },
      fontFamily: {
        display: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "SFMono-Regular",
          "ui-monospace",
          "monospace",
        ],
      },
      boxShadow: {
        /** Subtle lift for cards / chrome (replaces heavy panel) */
        panel: "0 6px 20px -6px rgba(0,0,0,0.45)",
        /** Search dropdown + floating panels */
        float: "0 10px 28px -8px rgba(0,0,0,0.5)",
        glow: "0 10px 15px 0 rgba(77,171,247,0.1), 0 4px 6px 0 rgba(77,171,247,0.1)",
      },
    },
  },
  plugins: [],
};
