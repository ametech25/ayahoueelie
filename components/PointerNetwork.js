import { useEffect, useRef } from "react";

// Réseau qui « détecte » le visiteur, sur tout le site : autour du pointeur, les nœuds
// s'allument, se relient entre eux et au curseur, avec un halo Azur discret.
// Souris uniquement ; s'éteint en fondu quand la souris s'arrête ; désactivé si
// l'utilisateur réduit les animations. Le calque ne capte aucun clic.
const RADIUS = 95; // zone d'influence du pointeur (px)
const LINK = 55; // distance max entre deux nœuds reliés (px)
const IDLE_MS = 2200; // extinction après immobilité

export default function PointerNetwork() {
  const ref = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = ref.current;
    if (!fine || reduce || !canvas) return;

    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, running = false, idle = 0, frame = 0;
    let nodes = [];
    let accent = "0 127 255";
    const p = { x: 0, y: 0, tx: 0, ty: 0, on: false, a: 0, seen: false };

    const readColor = () => {
      accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || accent;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 4200); // plus dense : la zone est petite
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        big: Math.random() < 0.18,
      }));
    };

    const draw = () => {
      frame++;
      if (frame % 45 === 1) readColor();
      p.x += (p.tx - p.x) * 0.22;
      p.y += (p.ty - p.y) * 0.22;
      p.a += ((p.on ? 1 : 0) - p.a) * 0.07;
      ctx.clearRect(0, 0, w, h);
      if (!p.on && p.a < 0.01) {
        running = false;
        return;
      }

      // Halo sous le pointeur
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, RADIUS);
      g.addColorStop(0, `rgb(${accent} / ${0.11 * p.a})`);
      g.addColorStop(1, `rgb(${accent} / 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(p.x - RADIUS, p.y - RADIUS, RADIUS * 2, RADIUS * 2);

      // Nœuds proches du pointeur
      const near = [];
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const d = Math.hypot(n.x - p.x, n.y - p.y);
        if (d < RADIUS) near.push({ n, f: 1 - d / RADIUS });
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < near.length; i++) {
        const a = near[i];
        for (let j = i + 1; j < near.length; j++) {
          const b = near[j];
          const d = Math.hypot(a.n.x - b.n.x, a.n.y - b.n.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgb(${accent} / ${0.55 * (1 - d / LINK) * a.f * b.f * p.a})`;
            ctx.beginPath();
            ctx.moveTo(a.n.x, a.n.y);
            ctx.lineTo(b.n.x, b.n.y);
            ctx.stroke();
          }
        }
        // Liaison vers le pointeur
        ctx.strokeStyle = `rgb(${accent} / ${0.6 * a.f * p.a})`;
        ctx.beginPath();
        ctx.moveTo(a.n.x, a.n.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      for (const { n, f } of near) {
        ctx.fillStyle = `rgb(${accent} / ${(n.big ? 0.95 : 0.7) * f * p.a})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.big ? 2 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Point de visée au centre
      ctx.fillStyle = `rgb(${accent} / ${0.9 * p.a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      p.tx = e.clientX;
      p.ty = e.clientY;
      if (!p.seen) {
        p.x = p.tx;
        p.y = p.ty;
        p.seen = true;
      }
      p.on = true;
      clearTimeout(idle);
      idle = setTimeout(() => (p.on = false), IDLE_MS);
      start();
    };
    const onLeave = () => {
      p.on = false;
    };

    readColor();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}
