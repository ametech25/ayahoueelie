// Liens entre pages. En production : basePath défini dans site.config.js (vide avec le domaine ayahoueelie.com).
// En aperçu (fichiers autonomes), les URL sont fournies par les variables d'environnement.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const HOME_URL = process.env.NEXT_PUBLIC_HOME_URL || `${BASE}/`;
export const JOURNAL_URL = process.env.NEXT_PUBLIC_JOURNAL_URL || `${BASE}/journal/`;
// Pages de réalisations : /realisations/<clé>/ (aperçu : fichier à plat, voir build_preview)
export function realisationUrl(slug) {
  const pattern = process.env.NEXT_PUBLIC_REALISATION_URL;
  return pattern ? pattern.replace("{slug}", slug) : `${BASE}/realisations/${slug}/`;
}

export function homeAnchor(hash) {
  return `${HOME_URL}${hash}`;
}
