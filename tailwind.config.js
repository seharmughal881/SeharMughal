/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        nav: "#1E2836",
        purple: {
          200: "#E9D5FF",
          600: "#9333EA",
          900: "#581C87",
        },
      },
    },
  },
};
