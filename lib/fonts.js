import localFont from "next/font/local";

// Polices hébergées sur le site (sous-ensemble latin, licence SIL OFL) :
// pas de préchargement (le portrait passe en premier), métriques de repli ajustées
// pour éviter les décalages de mise en page.
export const display = localFont({
  src: [
    { path: "../styles/fonts/unbounded-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../styles/fonts/unbounded-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  fallback: ["Arial", "sans-serif"],
});

export const sans = localFont({
  src: "../styles/fonts/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const mono = localFont({
  src: "../styles/fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
});

export const brand = localFont({
  src: "../styles/fonts/michroma-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  fallback: ["Arial", "sans-serif"],
});
