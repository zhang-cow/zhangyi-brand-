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
        green: {
          primary: "#4CA97B",
          dark: "#1B3B2A",
        },
        muted: "#5B6B62",
        ink: "#111111",
        line: "#EEEEEE",
      },
      backgroundImage: {
        "gradient-soft": "linear-gradient(to bottom, #F2FBF5, #E8F5EE, #FCFDF9)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-noto-sans-sc)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.15", fontWeight: "700" }],
        h2: ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["1.25rem", { lineHeight: "1.7", fontWeight: "400" }],
        caption: ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
      },
      spacing: {
        "18": "4.5rem",
        "24": "6rem",
        "32": "8rem",
      },
      maxWidth: {
        page: "1440px",
        prose: "820px",
      },
      borderRadius: {
        card: "24px",
        "card-lg": "32px",
        pill: "999px",
        image: "24px",
      },
      backdropBlur: {
        glass: "24px",
      },
      boxShadow: {
        subtle: "0 8px 30px rgba(0,0,0,0.05)",
        glass: "0 8px 32px rgba(0,0,0,0.08)",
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
        flip: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(180deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.6s ease-out both",
        flip: "flip 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
