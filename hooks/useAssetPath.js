import { useRouter } from "next/router";

// Préfixe les chemins locaux absolus (« /images/… ») avec le basePath (GitHub Pages).
// Les URL externes, data: et les chemins relatifs (aperçu autonome) restent tels quels.
export function useAssetPath(path) {
  const router = useRouter();
  if (/^(https?:|data:)/.test(path) || !path.startsWith("/")) return path;
  return `${router.basePath || ""}${path}`;
}
