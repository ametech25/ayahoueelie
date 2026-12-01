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
        accent: v("accent"), // même bleu que les liens : une seule couleur d'accent
        ok: v("ok"), // validation uniquement
        night: "#07152E",
        azur: { DEFAULT: "#007FFF", deep: "#0066CC", light: "#66B2FF", pale: "#E6F1FF" },
      },
      // Une seule famille (IBM Plex Sans) : les anciens noms pointent tous vers elle
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        brand: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "8px" },
      boxShadow: {
        soft: "0 1px 2px rgb(7 21 46 / 0.05), 0 4px 12px rgb(7 21 46 / 0.05)",
        lift: "0 2px 6px rgb(7 21 46 / 0.06), 0 12px 28px rgb(7 21 46 / 0.08)",
      },
      maxWidth: { site: "1120px" },
    },
  },
  plugins: [],
};
