import type { Config } from "tailwindcss";

// ─────────────────────────────────────────────────────────────
// DaVinci PlayStation & Electronics — Design Tokens
// Palette (brief-mandated):
//   bg      #FFFFFF  — bright, strong white (light mode canvas)
//   bg-dark #0A0A0F  — near-black showroom (dark mode canvas)
//   accent  #00BFFF  — bright blue (buttons / links / headings)
//   accent-2 #0080FF — deeper blue for gradients / depth
// Type:
//   display — "Rajdhani" (technical, angular, gaming-console feel)
//   body    — "Inter" (neutral, highly legible workhorse)
// ─────────────────────────────────────────────────────────────
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#FFFFFF",
          dark: "#0A0A0F",
        },
        ink: {
          DEFAULT: "#0A0A0F",
          dark: "#F5F7FA",
        },
        accent: {
          DEFAULT: "#00BFFF",
          deep: "#0080FF",
          soft: "#E6F8FF",
        },
        surface: {
          DEFAULT: "#F7FAFC",
          dark: "#12121A",
        },
        line: {
          DEFAULT: "#E7EDF3",
          dark: "#22222E",
        },
      },
      fontFamily: {
        display: ["var(--font-rajdhani)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 191, 255, 0.35)",
        "glow-lg": "0 0 80px rgba(0, 191, 255, 0.25)",
        card: "0 8px 30px rgba(10, 10, 15, 0.06)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, #E7EDF3 1px, transparent 1px), linear-gradient(to bottom, #E7EDF3 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, #22222E 1px, transparent 1px), linear-gradient(to bottom, #22222E 1px, transparent 1px)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
