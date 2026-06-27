import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#ebf8ff",
          100: "#bee3f8",
          400: "#63b3ed",
          500: "#3182ce",
          600: "#4c51bf",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "Menlo", "Monaco", "monospace"],
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            maxWidth: "none",
            "h1, h2, h3, h4": {
              scrollMarginTop: "5rem",
            },
            code: {
              fontWeight: "500",
              "&::before": { content: '""' },
              "&::after":  { content: '""' },
            },
            "pre code": {
              fontWeight: "400",
            },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
