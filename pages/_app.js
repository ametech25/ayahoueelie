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
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export default function App({ Component, pageProps }) {
  useCardSpotlight();
  return (
    <PrefsProvider>
      <MotionConfig reducedMotion="user">
        <Component {...pageProps} />
      </MotionConfig>
    </PrefsProvider>
  );
}
