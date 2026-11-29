import "@/styles/globals.css";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { PrefsProvider } from "@/lib/prefs";

// Halo qui suit le pointeur sur les cartes (.card)
function useCardSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);
}

// Inclinaison 3D des cartes .tilt sous le pointeur (souris uniquement, jamais si
// l'utilisateur limite les animations). Utilise la propriété CSS `rotate` pour ne pas
// écraser les transformations posées par Framer Motion.
function useCardTilt() {
  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const MAX = 5; // degrés
    let current = null;
    const reset = () => {
      if (current) current.style.rotate = "";
      current = null;
    };
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".tilt");
      if (card !== current) reset();
      if (!card) return;
      current = card;
      const r = card.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const dy = ((e.clientY - r.top) / r.height) * 2 - 1;
      const mag = Math.min(1, Math.hypot(dx, dy));
      if (mag < 0.02) return;
      card.style.rotate = `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${(mag * MAX).toFixed(2)}deg`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);
}

export default function App({ Component, pageProps }) {
  useCardSpotlight();
  useCardTilt();
  return (
    <PrefsProvider>
      <MotionConfig reducedMotion="user">
        <Component {...pageProps} />
      </MotionConfig>
    </PrefsProvider>
  );
}
