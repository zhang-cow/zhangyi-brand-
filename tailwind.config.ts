import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111", // primary text
        muted: "#666666", // secondary text
        line: "#EEEEEE", // border
        divider: "#F5F5F5", // divider
        accent: "#0F766E", // the single allowed accent
      },
      fontFamily: {
        // Chinese primary (Noto Sans SC as a HarmonyOS Sans stand-in) + Inter for Latin
        sans: [
          "var(--font-inter)",
          "var(--font-noto-sans-sc)",
          "system-ui",
          "-apple-system",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      fontSize: {
        // Type scale from 03_Design_System
        h1: ["3.5rem", { lineHeight: "1.15", fontWeight: "700" }], // 56
        h2: ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }], // 40
        h3: ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }], // 28
        body: ["1.25rem", { lineHeight: "1.7", fontWeight: "400" }], // 20
        caption: ["1rem", { lineHeight: "1.6", fontWeight: "400" }], // 16
        small: ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }], // 14
      },
      spacing: {
        // 8pt grid extensions
        "18": "4.5rem", // 72 (header height)
        "24": "6rem", // 96 (section rhythm)
        "32": "8rem", // 128
      },
      maxWidth: {
        page: "1440px",
        prose: "820px",
      },
      borderRadius: {
        card: "16px",
        image: "24px",
      },
      boxShadow: {
        subtle: "0 8px 30px rgba(0,0,0,0.05)",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scroll-hint": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.6s ease-out both",
        "scroll-hint": "scroll-hint 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
