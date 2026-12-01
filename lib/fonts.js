import localFont from "next/font/local";

// Une seule famille pour tout le site : IBM Plex Sans (licence SIL OFL, sous-ensemble latin),
// hébergée sur le site. Pas de préchargement (le portrait passe en premier) ;
// métriques de repli ajustées pour éviter les décalages de mise en page.
export const sans = localFont({
  src: [
    { path: "../styles/fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../styles/fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../styles/fonts/ibm-plex-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
