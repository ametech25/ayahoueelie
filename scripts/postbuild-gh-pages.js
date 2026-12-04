const fs = require("fs");
const path = require("path");
const site = require("../site.config");

const outDir = path.join(__dirname, "..", "out");
const indexPath = path.join(outDir, "index.html");

if (!fs.existsSync(indexPath)) {
  console.error("postbuild-gh-pages: out/index.html introuvable. Lancez npm run build.");
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexPath, "utf8");
fs.writeFileSync(path.join(outDir, "404.html"), indexHtml);
console.log("postbuild-gh-pages: 404.html synchronisé avec index.html");

// Sitemap : les pages à faire indexer (accueil, journal, réalisations). Pas la 404,
// ni /cv (simple lecteur PDF), ni /creations (page non reliée au menu).
const pages = [""];
if (fs.existsSync(path.join(outDir, "journal", "index.html"))) pages.push("journal/");
const realDir = path.join(outDir, "realisations");
if (fs.existsSync(realDir)) {
  for (const slug of fs.readdirSync(realDir).sort()) {
    if (fs.existsSync(path.join(realDir, slug, "index.html"))) pages.push(`realisations/${slug}/`);
  }
}
const urls = pages
  .map((p) => `  <url><loc>${site.siteUrl}${p}</loc>${p === "" ? "<priority>1.0</priority>" : ""}</url>`)
  .join("\n");
fs.writeFileSync(
  path.join(outDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
// robots.txt n'est lu par les moteurs qu'à la racine d'un domaine : utile dès qu'un domaine personnel est branché.
fs.writeFileSync(path.join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}sitemap.xml\n`);
// Fichier CNAME attendu par GitHub Pages pour un domaine personnel
if (site.customDomain) fs.writeFileSync(path.join(outDir, "CNAME"), `${site.customDomain}\n`);
console.log(`postbuild-gh-pages: sitemap.xml (${pages.length} pages) et robots.txt pour ${site.siteUrl}`);
