/** @type {import('tailwindcss').Config} */
import filters from "tailwindcss-filters";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
      },
      fontFamily: {
        NeueMontreal: ["NeueMontreal-Regular", "sans-serif"],

        founders: ["Founders Grotesk", "sans-serif"],
        foundersCond: ["Founders Grotesk X-Condensed", "sans-serif"],
      },
    },
  },
  plugins: [
    filters, // Ensure this is included
  ],
};
