import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";

// Logos d'organisations : toujours sur tuile blanche (lisibles en thème sombre)
export default function Logo({ src, alt, className = "h-12", tile = "" }) {
  const url = useAssetPath(src);
  return (
    <span className={`inline-flex shrink-0 items-center rounded-xl border border-ink/10 bg-white p-1.5 ${tile}`}>
      <img src={url} alt={alt} {...dims(src)} className={`${className} w-auto object-contain`} loading="lazy" decoding="async" />
    </span>
  );
}
