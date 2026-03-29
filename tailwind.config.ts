import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#111111",
        foreground: "#F9FAFB",
        primary: "#F97316",
        secondary: "#FB923C",
        accent: "#FACC15",
        surface: {
          DEFAULT: "#111111",
          lowest: "#0E0E0E",
          low: "#1C1B1B",
          high: "#2A2A2A",
          highest: "#353534",
          variant: "rgba(229, 226, 225, 0.04)",
        },
        "on-surface": "#E5E2E1",
        "on-surface-variant": "#A3A3A3",
        text: {
          primary: "#F9FAFB",
          muted: "#9CA3AF",
        }
      },
      borderRadius: {
        button: "10px",
        card: "20px",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "mesh-hero": "var(--mesh-hero)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
