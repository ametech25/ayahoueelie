import "@/styles/globals.css";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { useEffect } from "react";
import { PrefsProvider } from "@/lib/prefs";
import { sans } from "@/lib/fonts";
import Notice from "@/components/Notice";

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

export default function App({ Component, pageProps }) {
  useReveal();
  return (
    <PrefsProvider>
      <style jsx global>{`
        :root {
          --font-sans: ${sans.style.fontFamily};
        }
      `}</style>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Component {...pageProps} />
          <Notice />
        </MotionConfig>
      </LazyMotion>
    </PrefsProvider>
  );
}
