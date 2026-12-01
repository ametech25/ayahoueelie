// Liens entre pages. En production : basePath GitHub Pages (« /ayahoueelie »).
// En aperçu (fichiers autonomes), les URL sont fournies par les variables d'environnement.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const HOME_URL = process.env.NEXT_PUBLIC_HOME_URL || `${BASE}/`;
export const JOURNAL_URL = process.env.NEXT_PUBLIC_JOURNAL_URL || `${BASE}/journal/`;
export const ACE_URL = process.env.NEXT_PUBLIC_ACE_URL || `${BASE}/ace/`;

export function homeAnchor(hash) {
  return `${HOME_URL}${hash}`;
}
