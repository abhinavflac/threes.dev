import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,scss}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        graphite: "#141414",
        line: "rgba(255,255,255,0.11)",
        muted: "#9A9A9A",
        violet: "#76DEC8",
        indigo: "#123F38",
        cyan: "#7DD3FC",
        terminal: "#A7EADC",
        signal: "#F59E0B"
      },
      fontFamily: {
        roobert: [
          "Roobert",
          "Inter",
          "Geist",
          "Avenir Next",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        sans: ["Inter", "Geist", "Avenir Next", "Helvetica Neue", "Arial", "sans-serif"]
      },
      screens: {
        "3xl": "1800px"
      }
    }
  },
  plugins: []
};

export default config;
