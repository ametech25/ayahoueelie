/** @type {import('next').NextConfig} */
// basePath uniquement au build (GitHub Pages), pas en `npm run dev`
const isPagesBuild = process.env.npm_lifecycle_event === "build";
const site = require("./site.config");
const basePath = isPagesBuild ? site.basePath : "";
const isProductionSite = isPagesBuild && (!process.env.CF_PAGES || process.env.CF_PAGES_BRANCH === "master");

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
    // Statistiques seulement sur le site publié : pas en développement, ni dans les aperçus,
    // ni sur les déploiements d'aperçu Cloudflare Pages (branches autres que master)
    NEXT_PUBLIC_ANALYTICS_TOKEN: isProductionSite ? site.analyticsToken : "",
  },
};

module.exports = nextConfig;
