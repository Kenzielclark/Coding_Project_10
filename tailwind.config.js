export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          300: "#93c5fd",
          500: "#3b82f6",
          700: "#1d4ed8"
        },
        surface: "#0f172a"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(59, 130, 246, 0.15)"
      }
    }
  },
  plugins: []
};
