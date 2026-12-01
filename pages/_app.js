import "@/styles/globals.css";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { useEffect } from "react";
import { PrefsProvider } from "@/lib/prefs";
import { display, sans, mono, brand } from "@/lib/fonts";
import PointerNetwork from "@/components/PointerNetwork";

// Halo qui suit le pointeur sur les cartes (.card)
function useCardSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".card, .spot");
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
      if (current !== card) {
        // Perspective sur le parent (une fois), pour que l'inclinaison soit en 3D partout
        const par = card.parentElement;
        if (par && getComputedStyle(par).perspective === "none") par.style.perspective = "1400px";
      }
      current = card;
      const r = card.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const dy = ((e.clientY - r.top) / r.height) * 2 - 1;
      const mag = Math.min(1, Math.hypot(dx, dy));
      if (mag < 0.02) return;
      const max = Math.max(1.5, Math.min(MAX, 1800 / r.width)); // grandes cartes : inclinaison plus douce
      card.style.rotate = `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${(mag * max).toFixed(2)}deg`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);
}

// Apparitions au scroll : un seul observateur pour tous les [data-reveal]
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -60px 0px" }
    );
    const scan = (root) => root.querySelectorAll?.("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    scan(document);
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && (n.matches("[data-reveal]") ? io.observe(n) : scan(n)))));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

// Met en pause les animations CSS des sections qui ne sont pas à l'écran
function usePauseOffscreen() {
  useEffect(() => {
    const els = document.querySelectorAll("main section, footer");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "200px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App({ Component, pageProps }) {
  useCardSpotlight();
  useCardTilt();
  usePauseOffscreen();
  useReveal();
  return (
    <PrefsProvider>
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-sans: ${sans.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
          --font-brand: ${brand.style.fontFamily};
        }
      `}</style>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Component {...pageProps} />
          <PointerNetwork />
        </MotionConfig>
      </LazyMotion>
    </PrefsProvider>
  );
}
