import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: "#0B0B0B",
        secondary: "#1A1A1A",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F6E7A1",
          dark: "#A9842A",
        },
        surface: "#FAFAFA",
        ink: "#222222",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #F6E7A1 50%, #D4AF37 100%)",
        "dark-gradient": "linear-gradient(180deg, #0B0B0B 0%, #1A1A1A 100%)",
        "radial-glow": "radial-gradient(circle at center, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0) 70%)",
      },
      boxShadow: {
        gold: "0 8px 32px -8px rgba(212,175,55,0.35)",
        glass: "0 8px 32px 0 rgba(0,0,0,0.08)",
        "glass-dark": "0 8px 32px 0 rgba(0,0,0,0.5)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
