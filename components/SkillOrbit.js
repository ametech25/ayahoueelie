import { useEffect, useRef } from "react";
import { useAssetPath } from "@/hooks/useAssetPath";
import { toolIcon } from "@/lib/toolIcons";
import { IconShield } from "@/components/Icons";

// Logos des compétences en orbite autour d'un bouclier (pied de page).
// Anneau intérieur : le Cloud (le cap) ; puis sécurité et réseaux ; puis dev et données.
// Orbites vues en perspective : un logo à l'avant est plus grand, plus net et passe devant.
const RINGS = [
  { r: 0.4, period: 34, dir: -1, keys: ["azure", "aws", "oracle", "docker"] },
  { r: 0.68, period: 48, dir: 1, keys: ["kali", "wireshark", "zap", "owasp", "cisco", "linux", "windows"] },
  { r: 0.96, period: 66, dir: -1, keys: ["python", "html", "css", "js", "ts", "php", "mysql", "pandas", "git", "github"] },
];
const ITEMS = RINGS.flatMap((ring, ri) =>
  ring.keys.map((k, j) => ({ k, ri, a0: (j / ring.keys.length) * Math.PI * 2 + ri * 0.7 }))
);
const TILT = 0.44; // rayon vertical / rayon horizontal

function Chip({ k, px }) {
  const i = toolIcon(k);
  const src = useAssetPath(i.src);
  const box = Math.round(px * 0.6);
  const w = i.w >= i.h ? box : Math.round((box * i.w) / i.h);
  const h = i.w >= i.h ? Math.round((box * i.h) / i.w) : box;
  return (
    <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-white shadow-[0_6px_22px_-4px_rgb(0_127_255/0.55)] ring-1 ring-white/80">
      <img src={src} alt="" width={w} height={h} loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}

export default function SkillOrbit({ className = "", small = false }) {
  const stage = useRef(null);
  const chips = useRef([]);
  const px = small ? 32 : 42;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = el.clientWidth, H = el.clientHeight, raf = 0, visible = false;
    const t0 = performance.now();

    const place = (now) => {
      const t = (now - t0) / 1000;
      const cx = W / 2, cy = H / 2, R = W / 2 - px / 2;
      ITEMS.forEach((it, n) => {
        const node = chips.current[n];
        if (!node) return;
        const ring = RINGS[it.ri];
        const a = it.a0 + ring.dir * ((t / ring.period) * Math.PI * 2);
        const rx = R * ring.r;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * rx * TILT;
        const depth = (Math.sin(a) + 1) / 2; // 0 à l'arrière, 1 à l'avant
        const s = 0.7 + 0.3 * depth;
        node.style.transform = `translate(${(x - px / 2).toFixed(1)}px, ${(y - px / 2).toFixed(1)}px) scale(${s.toFixed(3)})`;
        node.style.opacity = (0.45 + 0.55 * depth).toFixed(2);
        node.style.zIndex = String(Math.round(depth * 100));
      });
    };
    const loop = (now) => {
      place(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const ro = new ResizeObserver(() => {
      W = el.clientWidth;
      H = el.clientHeight;
      place(performance.now());
    });
    ro.observe(el);
    place(t0);

    if (reduce) return () => ro.disconnect();
    // Animation seulement quand le pied de page est visible
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [px]);

  return (
    <div ref={stage} aria-hidden className={`pointer-events-none relative aspect-[4/3] select-none ${className}`}>
      {/* Trajectoires */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        {RINGS.map((ring) => (
          <ellipse
            key={ring.r}
            cx="50"
            cy="50"
            rx={ring.r * 45}
            ry={ring.r * 45 * TILT * (4 / 3)}
            fill="none"
            stroke="rgb(102 178 255 / 0.28)"
            strokeWidth="1"
            strokeDasharray={ring.r < 0.9 ? "3 5" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {/* Bouclier au centre : la cybersécurité, cœur du parcours */}
      <span className="absolute left-1/2 top-1/2 z-[50] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-radar rounded-full bg-azur/40" />
        <span
          className="relative flex items-center justify-center rounded-full bg-azur text-white shadow-[0_0_40px_rgb(0_127_255/0.7)] ring-2 ring-azur-light/60"
          style={{ width: px + 14, height: px + 14 }}
        >
          <IconShield width={small ? 20 : 26} height={small ? 20 : 26} />
        </span>
      </span>
      {ITEMS.map((it, n) => (
        <span
          key={it.k}
          ref={(node) => (chips.current[n] = node)}
          className="absolute left-0 top-0 will-change-transform"
          style={{ width: px, height: px, opacity: 0 }}
        >
          <Chip k={it.k} px={px} />
        </span>
      ))}
    </div>
  );
}
