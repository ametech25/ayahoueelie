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
        signature: ["'Great Vibes'", "cursive"],
      },
      borderRadius: { card: "16px" },
      boxShadow: {
        soft: "0 1px 2px rgb(7 21 46 / 0.04), 0 8px 24px rgb(7 21 46 / 0.06)",
        lift: "0 2px 4px rgb(7 21 46 / 0.05), 0 16px 40px rgb(7 21 46 / 0.10)",
      },
      maxWidth: { site: "1120px" },
      keyframes: {
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        radar: { "0%": { transform: "scale(1)", opacity: "0.55" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        radar: "radar 2.2s cubic-bezier(0.2,0.6,0.3,1) infinite",
        scan: "scan 6s linear infinite",
      },
    },
  },
  plugins: [],
};
