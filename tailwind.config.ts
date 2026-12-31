import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FFFDF5",
        cream: "#FFF6E5",
        butter: "#F9E8B5",
        gold: "#E8BD65",
        "gold-deep": "#D4A84A",
        beige: "#E9DDC9",
        charcoal: "#34332F",
        "charcoal-soft": "#4A4843",
        "warm-line": "#E8DCC6",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 8px 30px rgba(52, 51, 47, 0.06)",
        "warm-lg": "0 16px 50px rgba(52, 51, 47, 0.09)",
        "warm-glow": "0 8px 32px rgba(232, 189, 101, 0.18)",
      },
      backgroundImage: {
        "warm-gradient": "linear-gradient(135deg, #FFFDF5 0%, #FFF6E5 50%, #F9F0D8 100%)",
        "gold-gradient": "linear-gradient(135deg, #E8BD65 0%, #D9A94F 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.06)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "fade-in": "fade-in 1s ease-out both",
        "slow-zoom": "slow-zoom 18s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
export default config;
