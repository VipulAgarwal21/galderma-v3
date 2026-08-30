/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper:    "#F5F6F8",
        card:     "#FFFFFF",
        ink:      "#0B1B33",
        ink2:     "#33425B",
        muted:    "#6B7A90",
        line:     "#E5E9F0",
        blue:     "#1668C7",
        bluesoft: "#EAF2FC",
        amber:    "#C9861F",
        ambersoft:"#FAF1DE",
        green:    "#0E8C6B",
        greensoft:"#E4F3EE",
        red:      "#D24A44",
        redsoft:  "#FBECEB",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,27,51,0.04), 0 1px 3px rgba(11,27,51,0.03)",
        lift: "0 6px 24px rgba(11,27,51,0.08)",
      },
      borderRadius: {
        xl2: "14px",
      },
    },
  },
  plugins: [],
};
