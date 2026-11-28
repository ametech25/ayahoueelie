import { useRouter } from "next/router";

// Préfixe les chemins locaux avec le basePath (GitHub Pages).
// Les URL absolues et data: sont renvoyées telles quelles.
export function useAssetPath(path) {
  const router = useRouter();
  if (/^(https?:|data:)/.test(path)) return path;
  const base = router.basePath || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
