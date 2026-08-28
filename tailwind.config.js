/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sampled from the MMS wordmark: indigo + orange.
        brand: "#2C3AD6",
        signal: "#FD7014",
        ink: "#0F1330",
        paper: "#EEF0F5",
        line: "#C6CBDC",
        steel: "#5A6178",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        label: "0.14em",
      },
      maxWidth: {
        measure: "62ch",
      },
    },
  },
  plugins: [],
};
