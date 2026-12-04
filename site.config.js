// Adresse publique du site, en un seul endroit.
// Le jour où un domaine personnel est branché (ex. "ayahoue.com"), on le met dans customDomain :
// le site passe à la racine du domaine, et les liens internes, les aperçus de partage,
// le sitemap, robots.txt et le fichier CNAME suivent.
// Domaine choisi par Elie : ayahoueelie.com (pas encore acheté). Une fois acheté : customDomain = "ayahoueelie.com".
const customDomain = null;

const basePath = customDomain ? "" : "/ayahoueelie";
const siteUrl = customDomain ? `https://${customDomain}/` : "https://ametech25.github.io/ayahoueelie/";

module.exports = { customDomain, basePath, siteUrl };
