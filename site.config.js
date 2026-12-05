// Adresse publique du site, en un seul endroit.
// Le jour où un domaine personnel est branché (ex. "ayahoue.com"), on le met dans customDomain :
// le site passe à la racine du domaine, et les liens internes, les aperçus de partage,
// le sitemap, robots.txt et le fichier CNAME suivent.
// Domaine personnel d'Elie, acheté le 5 décembre 2026 chez Cloudflare Registrar.
const customDomain = "ayahoueelie.com";

const basePath = customDomain ? "" : "/ayahoueelie";
const siteUrl = customDomain ? `https://${customDomain}/` : "https://ametech25.github.io/ayahoueelie/";

// Statistiques de visite : Cloudflare Web Analytics (sans cookies ni pistage individuel).
// Jeton public du site, visible dans le code des pages : ce n'est pas un secret.
const analyticsToken = "fb52f01662d14556a35ddd402fe1a8a0";

module.exports = { customDomain, basePath, siteUrl, analyticsToken };
