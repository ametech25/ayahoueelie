/** @type {import('tailwindcss').Config} */
// Tokens issus du brand book. Les couleurs sémantiques passent par des variables
// CSS (styles/globals.css) pour basculer entre thème clair et sombre.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: v("ink"), // texte principal
        surface: v("surface"), // fond de page
        card: v("card"), // cartes
        soft: v("soft"), // bandes et fonds secondaires
        link: v("link"), // liens, petits accents lisibles
        brand: v("brand"), // fond des boutons principaux
        "on-brand": v("on-brand"), // texte sur boutons principaux
        accent: v("accent"), // Azur #007FFF : seule couleur d'accent (grands titres, points)
        ok: v("ok"), // validation uniquement
        night: "#07152E",
        azur: { DEFAULT: "#007FFF", deep: "#0066CC", light: "#66B2FF", pale: "#E6F1FF" },
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        brand: ["Michroma", "sans-serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "16px" },
      boxShadow: {
        soft: "0 1px 2px rgb(7 21 46 / 0.04), 0 8px 24px rgb(7 21 46 / 0.06)",
        lift: "0 2px 4px rgb(7 21 46 / 0.05), 0 16px 40px rgb(7 21 46 / 0.10)",
      },
      maxWidth: { site: "1120px" },
    },
  },
  plugins: [],
};
