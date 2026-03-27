export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",       // slate-900
        secondary: "#111827",// gray-900
        card: "#1e293b",     // slate-800
        accent: "#06b6d4",   // cyan-500
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
      keyframes: {
        "pop-out": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "pop-out": "pop-out 0.2s ease-out",
      },
    },
  },
  plugins: [],
};