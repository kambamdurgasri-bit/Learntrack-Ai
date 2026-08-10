/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Redesigned UI design tokens
        surface: {
          bg: "#F9FAFC",      // light app background
          card: "#FFFFFF",    // white card surface
          sunken: "#F3F4F8",  // input / sunken areas
        },
        ink: {
          900: "#2B3674",  // primary bold text (dark blue/purple)
          600: "#707EAE",  // secondary text (gray/blue)
          400: "#A3AED0",  // muted / placeholder text
        },
        brand: {
          50: "#F4F2FF",   // active tab/nav bg
          100: "#E9E3FF",
          400: "#A89BFC",  // charts / main accent
          500: "#8B7BFA",
          600: "#6B59F8",
          700: "#4D36E5",
        },
        accent: {
          orange: "#FF8F6B", // bell icon / logo icon
        }
      },
      fontFamily: {
        display: ["'Lexend'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,21,40,0.04), 0 8px 24px -12px rgba(17,21,40,0.08)",
      },
    },
  },
  plugins: [],
};
