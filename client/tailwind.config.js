/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#22d3ee",
          50: "#ecfeff",
          100: "#cffafe",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
        },
        secondary: {
          DEFAULT: "#818cf8",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
        },
        ink: {
          950: "#070a12",
          900: "#0b101d",
          800: "#111829",
          700: "#182238",
          600: "#22304d",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        pulse: "pulse 2.6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "mesh-drift": "meshDrift 26s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        meshDrift: {
          "0%, 100%": { backgroundPosition: "0% 0%, 100% 0%, 50% 100%" },
          "50%": { backgroundPosition: "30% 20%, 70% 30%, 60% 70%" },
        },
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 55% at 65% -10%, rgba(34,211,238,0.14), transparent), radial-gradient(ellipse 55% 45% at 15% 105%, rgba(79,70,229,0.1), transparent)",
        "grid-fade":
          "linear-gradient(to right, rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
