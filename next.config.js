/** @type {import('next').NextConfig} */
// basePath uniquement au build (GitHub Pages), pas en `npm run dev`
const isPagesBuild = process.env.npm_lifecycle_event === "build";
const site = require("./site.config");
const basePath = isPagesBuild ? site.basePath : "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  assetPrefix: isPagesBuild && basePath ? `${basePath}/` : undefined,
  trailingSlash: isPagesBuild,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: site.siteUrl,
    // Statistiques seulement sur le site publié (pas en développement ni dans les aperçus)
    NEXT_PUBLIC_ANALYTICS_TOKEN: isPagesBuild ? site.analyticsToken : "",
  },
};

module.exports = nextConfig;
