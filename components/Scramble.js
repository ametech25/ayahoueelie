import { useEffect, useRef, useState } from "react";

// Effet « déchiffrement » : les caractères défilent puis se fixent sur le texte réel.
const GLYPHS = "ABCDEF0123456789#$%&*<>/\\{}[]=+";

export default function Scramble({ text, className = "", duration = 900, trigger = "view" }) {
  const ref = useRef(null);
  const [out, setOut] = useState(text);
  const done = useRef(false);

  useEffect(() => {
    setOut(text);
    done.current = false;
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      if (done.current) return;
      done.current = true;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const fixed = Math.floor(p * text.length);
        let s = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          s += i < fixed || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setOut(s);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (trigger === "load") {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && run(), { rootMargin: "-10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text, duration, trigger]);

  return (
    <span ref={ref} className={`relative ${/\bblock\b/.test(className) ? "" : "inline-block"} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">{text}</span>
      <span aria-hidden className="absolute left-0 top-0 whitespace-nowrap">{out}</span>
    </span>
  );
}
