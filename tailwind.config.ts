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
        cream: {
          DEFAULT: "#FDF4EA",
          soft: "#FFFBF6",
          warm: "#F8E7D6",
        },
        ink: {
          DEFAULT: "#1A1614",
          muted: "#5C4E46",
          light: "#8D7C72",
        },
        brand: {
          peach: "#F6D7C7",
          apricot: "#FDDAB9",
          tangerine: "#EB7124",
          coral: "#EF4322",
          gold: "#E8A432",
          sienna: "#98573B",
          sage: "#3E6B48",
        },
        pastel: {
          pink: "#FBE2DA",
          "pink-deep": "#EF4322",
          lavender: "#F5E5D8",
          "lavender-deep": "#98573B",
          mint: "#E8F0E4",
          "mint-deep": "#3E6B48",
          peach: "#FDE5D4",
          "peach-deep": "#EB7124",
          sky: "#FBEAD6",
          "sky-deep": "#C96A2B",
          butter: "#FDF0CE",
        },
      },
      fontFamily: {
        display: ['"Fredoka"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 12px 36px -8px rgba(43, 33, 53, 0.08)",
        "soft-lg": "0 20px 50px -12px rgba(43, 33, 53, 0.12)",
        tactile: "0 6px 0 rgba(43, 33, 53, 0.08)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "float-medium": "floatMedium 4.5s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(2deg)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-5px) rotate(-2deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
