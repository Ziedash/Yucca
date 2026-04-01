/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F5F5DC",
          50:  "#FDFDF7",
          100: "#F5F5DC",
          200: "#EBEBB9",
          300: "#D8D88A",
        },
        green: {
          DEFAULT: "#2D4739",
          dark:    "#1A2D23",
          mid:     "#3D6150",
          light:   "#5A8A70",
          pale:    "#A8C5B5",
        },
        bark: "#6B4F3A",
        moss: "#7D9E6E",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body:    ["'DM Sans'", "sans-serif"],
        mono:    ["'DM Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-up":   "fadeUp 0.7s ease forwards",
        "leaf-sway": "leafSway 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        leafSway: {
          "0%, 100%": { transform: "rotate(-4deg) scale(1)" },
          "50%":      { transform: "rotate(4deg) scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};
