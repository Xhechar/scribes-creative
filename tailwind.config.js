/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // ── Palette ─────────────────────────────────────────────────
          // Deep blue is the anchor: text, header, footer, dark bands.
          // Orange is the action colour: buttons and highlights.
          // Sky is the fresh secondary: icon wells, tags, hover washes.
          dark:   "#031273", // brand deep blue (ink + dark surfaces)
          navy:   "#1D3FD8", // bright cobalt derived from the deep blue: links, icons, active states
          amber:  "#F47B26", // brand orange: primary buttons, highlights
          red:    "#CD533B", // brand red: alerts and sale badges only
          sky:    "#46C2F2", // secondary accent
          sun:    "#FFC53D", // stars and tiny highlights

          // ── Surfaces ────────────────────────────────────────────────
          paper:  "#FFFBF6", // warm white page background
          cream:  "#FFF1E3", // orange-tinted section background
          mist:   "#EAF4FF", // blue-tinted section background
          slate:  "#4A5278", // body copy
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body:    ["var(--font-body)", "sans-serif"],
        mono:    ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};