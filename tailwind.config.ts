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
        oxblood: {
          DEFAULT: "#7A2338",
          dark: "#5F1B2B",
          light: "#962D46",
          50: "#FAF3F5",
          100: "#F2E2E6",
        },
        ink: {
          DEFAULT: "#261F1F",
          muted: "#5C5252",
          light: "#8C7F7F",
        },
        ivory: {
          DEFAULT: "#F7F3EE",
          dark: "#EEE7DC",
          light: "#FDFBF8",
        },
        sand: {
          DEFAULT: "#E6D9CB",
          light: "#F2EBE2",
          border: "#D8C7B4",
        },
        brass: {
          DEFAULT: "#B18A4B",
          dark: "#8F6D35",
          light: "#D4AF6E",
        },
        surface: "#FFFFFF",
      },
      fontFamily: {
        serif: ["Newsreader", "Playfair Display", "Georgia", "serif"],
        sans: ["Geist", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "10px",
        xl: "12px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(38, 31, 31, 0.05), 0 1px 2px rgba(38, 31, 31, 0.03)",
        card: "0 4px 12px rgba(38, 31, 31, 0.06), 0 1px 3px rgba(38, 31, 31, 0.04)",
        elevated: "0 12px 28px rgba(38, 31, 31, 0.1), 0 4px 10px rgba(38, 31, 31, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
