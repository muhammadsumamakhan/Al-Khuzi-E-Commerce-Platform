import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "#9C7A45", // Deep Champagne Gold (buttons, headings)
          50: "#fbf7f0",
          100: "#f5ecdc",
          200: "#ebd8b8",
          300: "#dcc092",
          400: "#c9a670",
          500: "#b38e58",
          600: "#9C7A45",
          700: "#876838",
          800: "#7A5D33",
          900: "#6a5030",
          950: "#4a3820",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#FBF7F0", // Champagne White
          50: "#ffffff",
          100: "#FBF7F0",
          200: "#F5EDE0",
          300: "#EFE4D2",
          400: "#e3d2b6",
          500: "#d4bf9a",
          foreground: "#6a5030",
        },
        accent: {
          DEFAULT: "#D4B98A", // Champagne Gold
          50: "#fcf9f3",
          100: "#f6eedf",
          200: "#eddcbf",
          300: "#e2cba0",
          400: "#dcc59c",
          500: "#D4B98A",
          600: "#b89a64",
          700: "#9C7A45",
          800: "#7A5D33",
          900: "#5e4727",
          foreground: "#4a3820",
        },
        charcoal: {
          DEFAULT: "#242424",
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#3a3a3a",
          900: "#242424",
          950: "#151515",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Cinzel", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Amiri", "Traditional Arabic", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        luxury: "0 10px 30px -10px rgba(18, 60, 50, 0.12), 0 4px 6px -2px rgba(18, 60, 50, 0.05)",
        gold: "0 10px 25px -5px rgba(212, 185, 138, 0.35), 0 8px 10px -6px rgba(212, 185, 138, 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

