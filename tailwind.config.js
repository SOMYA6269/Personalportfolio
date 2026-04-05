/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        base: "var(--color-base)",
        surface: "var(--color-surface)",
        muted: "var(--color-muted)",
        text: "var(--color-text)",
        border: "var(--color-border)",
        accent: {
          purple: "#8b5cf6",
          blue: "#38bdf8",
          orange: "#fb923c",
        },
      },
      boxShadow: {
        glow: "0 20px 80px rgba(56, 189, 248, 0.18)",
        glass: "0 20px 60px rgba(15, 23, 42, 0.22)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
