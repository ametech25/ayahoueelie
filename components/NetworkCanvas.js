import { useEffect, useRef } from "react";

// Réseau animé : nœuds, liaisons et paquets de données qui circulent.
// Couleurs lues dans les variables CSS (suit le thème). Se met en pause hors écran
// et devient une image fixe si l'utilisateur réduit les animations.
export default function NetworkCanvas({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    // Image fixe si animations réduites ou sur téléphone (économie de batterie et de processeur)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches;
    let started = false;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, frame = 0;
    let nodes = [], packets = [];
    let accent = "0 127 255", ink = "7 21 46";
    const mouse = { x: -9999, y: -9999 };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || accent;
      ink = cs.getPropertyValue("--ink").trim() || ink;
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(22, Math.min(64, Math.round((w * h) / 20000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() < 0.15 ? 2.6 : 1.6,
      }));
      packets = [];
    };

    const LINK = 150;
    const draw = () => {
      frame++;
      if (frame % 60 === 1) readColors();
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      // Liaisons
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgb(${accent} / ${0.16 * (1 - d / LINK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (!reduce && packets.length < 7 && Math.random() < 0.0009) packets.push({ a, b, t: 0 });
          }
        }
        // Liaison vers le pointeur : le réseau « détecte » le visiteur
        const md = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgb(${accent} / ${0.35 * (1 - md / 180)})`;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }

      // Nœuds
      for (const n of nodes) {
        ctx.fillStyle = n.r > 2 ? `rgb(${accent} / 0.8)` : `rgb(${ink} / 0.25)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }

      // Paquets
      packets = packets.filter((p) => p.t <= 1 && Math.hypot(p.a.x - p.b.x, p.a.y - p.b.y) < LINK * 1.2);
      for (const p of packets) {
        p.t += 0.012;
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = `rgb(${accent})`;
        ctx.shadowColor = `rgb(${accent})`; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!reduce && visible && started) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    readColors(); resize(); draw();
    // L'animation démarre après le chargement, pour ne pas ralentir le premier affichage
    const startTimer = setTimeout(() => {
      started = true;
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    }, 1800);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce && started) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(); });
    ro.observe(canvas);
    const themeObs = new MutationObserver(() => { readColors(); if (reduce) draw(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      clearTimeout(startTimer); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); themeObs.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
