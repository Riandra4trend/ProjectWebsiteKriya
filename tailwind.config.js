/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontFamily: {
        prata: ["var(--font-prata)"],
        inter: ["var(--font-inter)"],
        poppins: ["var(--font-poppins)"],
        inconsolata: ["var(--font-inconsolata)"],
      },
      colors: {
        BLUE: {
          400: "#1B2E3C",
        },
        CREAM: {
          400: "#C5BEB6",
          600: "#A09A91",
        },
        GRAY: {
          200: "#D9D9D9",
          400: "#CECECE",
          600: "#BCB5AB",
        },
        DARK: {
          400: "#505050",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
