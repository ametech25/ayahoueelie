import localFont from "next/font/local";

// Une seule famille pour tout le site : Outfit (licence SIL OFL, sous-ensemble latin, police variable),
// hébergée sur le site. Pas de préchargement (le portrait passe en premier) ;
// métriques de repli ajustées pour éviter les décalages de mise en page.
export const sans = localFont({
  src: "../styles/fonts/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
