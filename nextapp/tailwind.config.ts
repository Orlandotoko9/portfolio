import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#07090f",
          2: "#0a0e1a",
          3: "#0e1424",
        },
        ink: {
          DEFAULT: "#e8ecf5",
          2: "#a8b1c7",
          3: "#6a7390",
        },
        cyan: {
          DEFAULT: "#00d9ff",
          2: "#5ce1ff",
        },
        violet: {
          DEFAULT: "#7c5cff",
        },
        gold: "#f0c674",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      animation: {
        pulse: "pulse 2s ease-in-out infinite",
        blink: "blink 1s steps(2) infinite",
        drift: "drift 25s ease-in-out infinite alternate",
        "draw-line": "drawLine 1.8s ease-out 0.6s forwards",
        "scroll-down": "scrollDown 2s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.2, 0.6, 0.2, 1) forwards",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        blink: { "50%": { opacity: "0" } },
        drift: {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "100%": { transform: "translate3d(-3%,2%,0) scale(1.04)" },
        },
        drawLine: { to: { strokeDashoffset: "0" } },
        scrollDown: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        fadeUp: {
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
