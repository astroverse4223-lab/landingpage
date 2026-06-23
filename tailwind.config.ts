import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core
        space: {
          950: "#050505",
          900: "#0a0a0f",
          800: "#0f1018",
          700: "#141522",
          600: "#1a1b2e",
        },
        graphite: {
          DEFAULT: "#111111",
          900: "#0a0a0a",
          800: "#111111",
          700: "#1a1a1a",
          600: "#222222",
        },
        // Accents
        electric: "#00D4FF",
        cyan: {
          glow: "#00FFFF",
        },
        neon: "#8A2BE2",
        plasma: "#B14BFF",
        // Surfaces
        glass: {
          DEFAULT: "rgba(255,255,255,0.04)",
          border: "rgba(255,255,255,0.08)",
          hover: "rgba(255,255,255,0.07)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(0,212,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.06) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse at center, rgba(0,212,255,0.18), rgba(138,43,226,0.10) 40%, transparent 70%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/></svg>\")",
      },
      boxShadow: {
        "glow-blue": "0 0 40px rgba(0,212,255,0.45), 0 0 80px rgba(0,212,255,0.25)",
        "glow-purple": "0 0 40px rgba(138,43,226,0.45), 0 0 80px rgba(138,43,226,0.25)",
        "glow-cyan": "0 0 30px rgba(0,255,255,0.55), 0 0 60px rgba(0,255,255,0.25)",
        "inset-glass": "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.4)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.6", filter: "blur(20px)" },
          "50%": { opacity: "1", filter: "blur(30px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        textGlow: {
          "0%,100%": {
            textShadow:
              "0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3)",
          },
          "50%": {
            textShadow:
              "0 0 30px rgba(138,43,226,0.7), 0 0 60px rgba(0,212,255,0.5)",
          },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        scan: "scan 4s linear infinite",
        "spin-slow": "spinSlow 20s linear infinite",
        "text-glow": "textGlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
