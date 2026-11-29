import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload, IconLinkedin, IconGithub } from "@/components/Icons";
import NetworkCanvas from "@/components/NetworkCanvas";
import Scramble from "@/components/Scramble";
import CountUp from "@/components/CountUp";

// Apparition en CSS : visible dès le premier affichage, sans attendre le JavaScript
const fade = (d) => ({ style: { animationDelay: `${d}s` } });

// Anneaux de visée (HUD) qui tournent lentement derrière le portrait
const TICKS = Array.from({ length: 72 }, (_, i) => i);
function Hud() {
  // Chaque anneau tourne dans son propre calque HTML (rotation gérée par la carte graphique,
  // sans repeindre le SVG à chaque image)
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[138%] -translate-x-1/2 -translate-y-1/2 sm:w-[132%] lg:w-[150%]">
      <div className="hud-spin absolute inset-0">
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          {TICKS.map((i) => {
            const a = (i / TICKS.length) * Math.PI * 2;
            const r1 = i % 6 === 0 ? 89 : 92;
            return (
              <line
                key={i}
                x1={100 + Math.cos(a) * r1}
                y1={100 + Math.sin(a) * r1}
                x2={100 + Math.cos(a) * 95}
                y2={100 + Math.sin(a) * 95}
                stroke="rgb(var(--accent) / 0.35)"
                strokeWidth={i % 6 === 0 ? 0.7 : 0.4}
              />
            );
          })}
          <circle cx="195" cy="100" r="1.6" fill="rgb(var(--accent))" />
        </svg>
      </div>
      <div className="hud-spin-rev absolute inset-0">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="84" fill="none" stroke="rgb(var(--accent) / 0.3)" strokeWidth="0.6" strokeDasharray="34 10 4 10" />
        </svg>
      </div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <circle cx="100" cy="100" r="76" fill="none" stroke="rgb(var(--accent) / 0.12)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

// Hero « direction » : nom et portrait d'abord, puis le positionnement et les repères clés
export default function Hero() {
  const { t, shared } = usePrefs();
  const h = t.hero;
  const cv = useAssetPath(shared.cvPath);
  const photo = useAssetPath(shared.profileImage);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
      <div aria-hidden className="drift-a absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="drift-b absolute -left-48 top-1/3 h-[420px] w-[420px] rounded-full bg-link/[0.07] blur-3xl" />
      <NetworkCanvas className="opacity-70 [mask-image:linear-gradient(to_right,transparent_5%,black_55%)] max-lg:opacity-40" />

      <div className="container-site relative grid items-center gap-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p {...fade(0)} className="hero-in inline-flex items-center gap-2 rounded-2xl border border-ok/25 sm:rounded-full bg-ok/[0.07] px-3 py-1.5 text-[13px] font-medium text-ok">
            <span className="h-2 w-2 shrink-0 rounded-full bg-ok" aria-hidden />
            {h.availability}
          </p>

          <h1 {...fade(0.06)} className="hero-in mt-6 font-display font-bold leading-[1.02] tracking-tight">
            <Scramble text={shared.lastName} trigger="load" duration={1300} className="block text-[2.6rem] text-accent sm:text-6xl lg:text-[4.4rem]" />
            <span className="block text-[2.2rem] sm:text-5xl lg:text-[3.5rem]">{shared.firstName}</span>
          </h1>

          <p {...fade(0.12)} className="hero-in mt-5 font-mono text-[13px] uppercase tracking-[0.14em] text-ink/60">
            <span className="text-link">&gt;_</span> {h.role} · {h.school}
          </p>

          <p {...fade(0.18)} className="hero-in mt-7 max-w-xl text-[1.3rem] font-medium leading-snug sm:text-[1.5rem]">
            {h.headline}
          </p>
          <p {...fade(0.24)} className="hero-in mt-4 max-w-xl text-ink/70">
            {h.pitch}
          </p>

          <div {...fade(0.3)} className="hero-in mt-9 flex flex-wrap gap-3">
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <IconDownload width={18} height={18} /> {t.ui.downloadCv}
            </a>
            <a href={shared.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconLinkedin width={18} height={18} /> LinkedIn
            </a>
            <a href={shared.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconGithub width={18} height={18} /> GitHub
            </a>
          </div>
        </div>

        {/* Portrait : cadre de visée, badge d'identité */}
        <figure className="relative order-1 mx-auto w-full max-w-[236px] sm:max-w-[320px] lg:order-2 lg:max-w-none">
          <div className="relative isolate">
            <Hud />
            <div className="relative overflow-hidden rounded-card border border-ink/[0.08] bg-soft shadow-lift">
              <img src={photo} alt={h.photoAlt} width={640} height={800} fetchpriority="high" className="aspect-[4/5] w-full object-cover object-top" decoding="async" />
              <span aria-hidden className="scan-once pointer-events-none absolute inset-0">
                <span className="absolute inset-x-0 top-0 h-24 -translate-y-full bg-gradient-to-b from-transparent via-accent/25 to-transparent">
                  <span className="absolute inset-x-0 bottom-1/2 h-px bg-accent shadow-[0_0_12px_rgb(var(--accent))]" />
                </span>
              </span>
            </div>
            {["-left-3 -top-3 border-l-2 border-t-2", "-right-3 -top-3 border-r-2 border-t-2", "-left-3 -bottom-3 border-b-2 border-l-2", "-right-3 -bottom-3 border-b-2 border-r-2"].map((c) => (
              <span key={c} aria-hidden className={`absolute h-8 w-8 rounded-[4px] border-accent ${c}`} />
            ))}
          </div>
          <figcaption className="absolute -bottom-6 -left-4 -right-4 rounded-xl sm:left-6 sm:right-6 border border-ink/10 bg-card/95 px-4 py-3 shadow-soft backdrop-blur">
            <span className="flex items-center justify-between gap-3">
              <span className="font-display text-[12px] font-semibold tracking-tight sm:text-[13px]">
                {shared.lastName} {shared.firstName}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-ok shadow-[0_0_0_4px_rgb(var(--ok)/0.15)]" aria-hidden />
            </span>
            <span className="mt-0.5 block font-mono text-[11px] text-ink/60">{h.whoami}</span>
          </figcaption>
        </figure>
      </div>

      {/* Bande de repères : lecture « dossier de direction » */}
      <div {...fade(0.36)} className="hero-in container-site relative pb-16 sm:pb-20">
        <dl className="grid grid-cols-2 border-y border-ink/10 lg:grid-cols-4">
          {h.strip.map((s, k) => (
            <div key={s.k} className={`flex flex-col px-1 py-5 sm:px-5 ${k % 2 ? "border-l border-ink/10 pl-4" : ""} ${k > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${k === 2 ? "lg:border-l" : ""}`}>
              <dt className="order-2 mt-1.5 text-[14px] leading-snug text-ink/70">{s.k}</dt>
              <dd className="order-1 font-display text-[1.7rem] font-bold leading-none tracking-tight text-accent sm:text-[2rem]">
                <CountUp value={s.v} />
                {s.sup && <sup className="ml-0.5 align-super text-[0.5em]">{s.sup}</sup>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
