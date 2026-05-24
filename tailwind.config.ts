import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        kongyot: {
          pink: "#f05193",
          blue: "#009FD1",
          purple: "#6b5095",
          brown: "#ba5835",
          ink: "#1f2737",
          mist: "#f7f8fd"
        },
        sukrutai: {
          pink: "#f05193",
          blue: "#009FD1",
          purple: "#6b5095",
          brown: "#ba5835",
          cream: "#fff7fb",
          ink: "#1f2737"
        }
      },
      boxShadow: {
        soft: "0 18px 48px rgba(73, 55, 110, 0.13)",
        glass: "0 22px 70px rgba(0, 159, 209, 0.18)",
        glow: "0 24px 80px rgba(240, 81, 147, 0.22)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
