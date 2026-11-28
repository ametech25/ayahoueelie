/** @type {import('tailwindcss').Config} */
// Tokens issus du brand book (DA personnelle d'Élie / AMÉ TECH)
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#07152E", // texte, fonds sombres
        azur: {
          DEFAULT: "#007FFF", // seule couleur d'accent (titres, éléments clés)
          deep: "#0066CC", // boutons, liens (contraste AA sur blanc)
          light: "#66B2FF", // détails sur fond sombre
          pale: "#E6F1FF", // fonds, cartes
        },
        ok: "#006837", // validation uniquement
        alert: "#C8102E", // alerte uniquement
      },
      fontFamily: {
        display: ["Michroma", "sans-serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(7,21,46,0.04), 0 8px 24px rgba(7,21,46,0.06)",
        lift: "0 2px 4px rgba(7,21,46,0.05), 0 16px 40px rgba(7,21,46,0.10)",
      },
      maxWidth: {
        site: "1120px",
      },
    },
  },
  plugins: [],
};
