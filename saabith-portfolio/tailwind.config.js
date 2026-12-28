/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        obsidian: "#030712",
        midnight: "#060b18",
        tealGlow: "#14f1d9",
        violetGlow: "#8b5cf6",
      },
      animation: {
        "gradient-shift": "gradient-shift 8s ease infinite",
        "orb-float": "orb-float 16s ease-in-out infinite",
        "orb-float-reverse": "orb-float-reverse 20s ease-in-out infinite",
        "marquee": "marquee 36s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "orb-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(40px, -30px, 0) scale(1.08)" },
          "66%": { transform: "translate3d(-30px, 25px, 0) scale(0.95)" },
        },
        "orb-float-reverse": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(-35px, 30px, 0) scale(1.06)" },
          "66%": { transform: "translate3d(30px, -25px, 0) scale(0.94)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
