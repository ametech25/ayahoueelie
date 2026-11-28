import { useEffect } from "react";
import { IconClose } from "@/components/Icons";

// Visionneuse plein écran (Échap ou clic hors de l'image pour fermer)
export default function Lightbox({ item, onClose, closeLabel = "Fermer" }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[90] flex items-center justify-center bg-night/90 p-4 backdrop-blur-sm" onClick={onClose}>
      <button type="button" aria-label={closeLabel} className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-night" onClick={onClose}>
        <IconClose />
      </button>
      <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.title} className="max-h-[82vh] w-auto rounded-xl object-contain shadow-lift" />
        {item.caption && <figcaption className="mt-3 text-center text-[14px] text-white/75">{item.caption}</figcaption>}
      </figure>
    </div>
  );
}
