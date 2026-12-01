import { useAssetPath } from "@/hooks/useAssetPath";

// Logo d'outil en couleurs officielles. Si une version claire existe, elle remplace
// l'originale en thème sombre (ou toujours, avec onDark, sur les pages à fond sombre).
export default function ToolLogo({ i, h = 14, onDark = false }) {
  const src = useAssetPath(i.src);
  const dark = useAssetPath(i.dark || i.src);
  const w = Math.round((h * i.w) / i.h);
  const common = { alt: "", width: w, height: h, loading: "lazy", decoding: "async", draggable: false };
  if (!i.dark) return <img src={src} {...common} className="shrink-0" />;
  if (onDark) return <img src={dark} {...common} className="shrink-0" />;
  return (
    <>
      <img src={src} {...common} className="shrink-0 dark:hidden" />
      <img src={dark} {...common} className="hidden shrink-0 dark:block" />
    </>
  );
}
