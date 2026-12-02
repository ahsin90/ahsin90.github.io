/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: { sans: ["Raleway", "ui-sans-serif", "system-ui", "sans-serif"] },
      colors: {
        primary: { DEFAULT: "#0892a8", dark: "#067587" },
        // soft: the original heading grey; only for large text (3.7:1 contrast passes for headings, not body copy)
        ink: { DEFAULT: "#281414", muted: "#5f5456", soft: "#8e8284" },
      },
    },
  },
};
