import { useEffect, useRef, useState } from "react";

// Compteur animé : « 1 000+ » part de 0. Le texte non numérique est conservé.
export default function CountUp({ value, className = "" }) {
  const m = String(value).match(/^([^\d]*)([\d\s,.  ]+)(.*)$/);
  const target = m ? parseInt(m[2].replace(/\D/g, ""), 10) : NaN;
  const sep = m && /[\s\u202f\u00a0]/.test(m[2]) ? "\u00a0" : m && m[2].includes(",") ? "," : "";
  const ref = useRef(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!Number.isFinite(target) || target < 5) return;
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, started = false;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);

  if (!m || !Number.isFinite(target)) return <span className={className}>{value}</span>;
  const format = (x) => (sep ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(x));
  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="invisible">{m[1]}{format(target)}{m[3]}</span>
      <span aria-hidden className="absolute left-0 top-0 whitespace-nowrap">{m[1]}{format(n)}{m[3]}</span>
    </span>
  );
}
