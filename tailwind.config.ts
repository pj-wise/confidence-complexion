import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#080808",
          900: "#080808",
          800: "#111111",
          700: "#1A1A1A",
          600: "#222222",
        },
        gold: {
          DEFAULT: "#C9A84C",
          shimmer: "#F0D98A",
          deep: "#8A7330",
        },
        cream: {
          DEFAULT: "#F0EBE1",
          muted: "#B8B0A4",
        },
        border: "rgba(201, 168, 76, 0.18)",
        ring: "rgba(201, 168, 76, 0.45)",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.32em",
        wider2: "0.18em",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #8A7330 0%, #C9A84C 35%, #F0D98A 55%, #C9A84C 75%, #8A7330 100%)",
        "gold-shine":
          "linear-gradient(120deg, #C9A84C 0%, #F0D98A 50%, #C9A84C 100%)",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,168,76,0.35), 0 8px 40px -10px rgba(201,168,76,0.18)",
        "gold-hover":
          "0 0 0 1px rgba(240,217,138,0.6), 0 12px 60px -10px rgba(201,168,76,0.35)",
        inset:
          "inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -1px 0 rgba(0,0,0,0.4)",
      },
      keyframes: {
        "ring-pulse": {
          "0%, 100%": {
            transform: "scale(1)",
            opacity: "0.55",
            boxShadow:
              "0 0 0 0 rgba(201,168,76,0.55), inset 0 0 30px rgba(201,168,76,0.15)",
          },
          "50%": {
            transform: "scale(1.03)",
            opacity: "0.95",
            boxShadow:
              "0 0 60px 0 rgba(240,217,138,0.45), inset 0 0 40px rgba(240,217,138,0.2)",
          },
        },
        "ring-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "ring-pulse": "ring-pulse 4s ease-in-out infinite",
        "ring-spin-slow": "ring-spin 30s linear infinite",
        shimmer: "shimmer 8s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
