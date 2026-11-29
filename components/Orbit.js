import { m as motion } from "framer-motion";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";

// Portrait au centre, rôles en orbite reliés par des liaisons en pointillés
export default function Orbit() {
  const { t, shared } = usePrefs();
  const tags = t.about.orbit;
  const photo = useAssetPath("/images/portrait-head-exec.webp");
  const n = tags.length;
  const pos = tags.map((_, k) => {
    const a = (-90 + (360 / n) * k) * (Math.PI / 180);
    return { x: 50 + Math.cos(a) * 44, y: 50 + Math.sin(a) * 41 };
  });

  return (
    <div className="relative">
      {/* Version large : orbite */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[500px] sm:block">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <circle cx="50" cy="50" r="39" fill="none" stroke="rgb(var(--ink) / 0.08)" strokeWidth="0.25" />
          <circle cx="50" cy="50" r="27" fill="none" stroke="rgb(var(--accent) / 0.25)" strokeWidth="0.3" strokeDasharray="1 1.6" className="animate-[spin_60s_linear_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          {pos.map((p, k) => (
            <line
              key={k}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              stroke="rgb(var(--accent) / 0.45)"
              strokeWidth="0.3"
              strokeDasharray="1 1.2"
              className="dash-flow"
            />
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2">
          <span aria-hidden className="absolute inset-[-10%] animate-radar rounded-full bg-accent/20" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-card shadow-[0_0_0_2px_rgb(var(--accent)/0.5),0_20px_60px_-10px_rgb(var(--accent)/0.5)]">
            <img src={photo} alt="" width={480} height={480} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        </div>

        {tags.map((tag, k) => (
          <motion.span
            key={tag}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-accent/30 bg-card/85 px-3 py-1.5 font-mono text-[11px] text-ink shadow-soft backdrop-blur"
            style={{ left: `${pos[k].x}%`, top: `${pos[k].y}%` }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
            viewport={{ once: true }}
            transition={{ opacity: { delay: 0.4 + k * 0.08 }, scale: { delay: 0.4 + k * 0.08 }, y: { delay: 1 + k * 0.3, duration: 4, repeat: Infinity, ease: "easeInOut" } }}
          >
            {tag}
          </motion.span>
        ))}
      </div>

      {/* Version mobile : portrait + liste */}
      <div className="flex flex-col items-center gap-5 sm:hidden">
        <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-card shadow-[0_0_0_2px_rgb(var(--accent)/0.5)]">
          <img src={photo} alt="" width={480} height={480} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
        <ul className="flex flex-wrap justify-center gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-accent/30 bg-card px-3 py-1.5 font-mono text-[11px]">{tag}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
