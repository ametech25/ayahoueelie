import { useEffect, useRef, useState } from "react";
import { m as motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import Logo from "@/components/Logo";
import { IconCap, IconBriefcase, IconFlag, IconRadar, IconPin, IconShield } from "@/components/Icons";

// Parcours en « trajectoire réseau » : une piste de circuit se trace au scroll,
// un paquet lumineux la parcourt et chaque nœud s'allume quand il est atteint.

const kindIcon = { edu: IconCap, exp: IconBriefcase, lead: IconFlag, now: IconRadar, ctf: IconShield };

function Trace({ active, side }) {
  // Piste de circuit entre le nœud et la carte : horizontale, puis coude à 45°
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 28"
      className={`pointer-events-none absolute top-[18px] hidden h-7 w-12 lg:block ${
        side === "right" ? "-left-12" : "-right-12 -scale-x-100"
      }`}
    >
      <path d="M0 8 H18 L28 18 H48" fill="none" stroke="rgb(var(--ink) / 0.12)" strokeWidth="2" />
      <motion.path
        d="M0 8 H18 L28 18 H48"
        fill="none"
        stroke="rgb(var(--accent))"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
      />
      <circle cx="46" cy="18" r="2.5" fill={active ? "rgb(var(--accent))" : "rgb(var(--ink) / 0.2)"} />
    </svg>
  );
}

// Noms des structures, pour le texte alternatif des logos
const ORG = { esatic: "ESATIC", it13: "IT13", ccd: "CCD", a2e: "A2E", ace: "ACE", ametech: "AMÉ TECH", dntic: "DNTIC", paradigm: "Paradigm Initiative", waveguards: "WaveGuards", ci: "Club Informatique", cisco: "Cisco", eburnikan: "EBURNI-KAN", ecowas: "ECOWAS CTF" };

function Row({ it, side, nowLabel, logos }) {
  const ref = useRef(null);
  const active = useInView(ref, { once: true, margin: "-35% 0px -35% 0px" });
  const Icon = kindIcon[it.kind] || IconCap;
  const isNow = it.kind === "now";
  const marks = it.logos || (it.logo ? [it.logo] : []);

  return (
    <li ref={ref} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-5 py-4 lg:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] lg:gap-x-0">
      {/* Nœud */}
      <div className="relative col-start-1 row-start-1 flex justify-center pt-3 lg:col-start-2">
        {isNow && <span aria-hidden className="absolute top-3 h-10 w-10 animate-radar rounded-xl bg-accent/40" />}
        <span
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-all duration-500 ${
            active
              ? "border-accent bg-accent text-white shadow-[0_0_0_5px_rgb(var(--accent)/0.15),0_0_22px_rgb(var(--accent)/0.55)]"
              : "border-ink/15 bg-card text-ink/60"
          }`}
        >
          <Icon width={18} height={18} />
        </span>
      </div>

      {/* Carte */}
      <motion.div
        className={`relative col-start-2 row-start-1 ${side === "left" ? "lg:col-start-1" : "lg:col-start-3"}`}
        initial={{ opacity: 0, x: side === "left" ? -24 : 24 }}
        animate={active ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <Trace active={active} side={side} />
        <div className={`card tilt group p-5 sm:p-6 ${isNow ? "border-accent/50 shadow-[0_0_0_1px_rgb(var(--accent)/0.25),0_18px_50px_-12px_rgb(var(--accent)/0.35)]" : ""}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-soft px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-link">{it.year}</span>
            {isNow && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-white" /> {nowLabel}
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <h3 className={`font-semibold leading-snug ${isNow ? "font-display text-lg" : "text-[17px]"}`}>{it.title}</h3>
              <p className="mt-1 text-[15px] text-ink/65">{it.org}</p>
            </div>
            {marks.length === 1 && <Logo src={logos[marks[0]]} alt={`Logo ${ORG[marks[0]] || marks[0]}`} className="h-8" />}
          </div>
          {it.text && <p className="mt-2 text-[15px] text-ink/75">{it.text}</p>}
          {marks.length > 1 && (
            <ul className="mt-4 flex flex-wrap items-center gap-2">
              {marks.map((k) => (
                <li key={k}>
                  <Logo src={logos[k]} alt={`Logo ${ORG[k] || k}`} className="h-7" />
                </li>
              ))}
            </ul>
          )}
          {it.places && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {it.places.map((pl) => (
                <li key={pl} className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[11px] text-ink/70">
                  <IconPin width={13} height={13} className="text-link" /> {pl}
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </li>
  );
}

function PhaseChip({ ph }) {
  const ref = useRef(null);
  const active = useInView(ref, { once: true, margin: "-30% 0px -40% 0px" });
  return (
    <div ref={ref} className="relative z-30 py-5 lg:flex lg:justify-center">
      <div
        className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border bg-surface px-4 py-2 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors duration-500 ${
          active ? "border-accent/55" : "border-ink/10"
        }`}
      >
        <span className="text-link">{ph.tag}</span>
        <span className="text-ink">{ph.label}</span>
        <span className="text-ink/60">{ph.period}</span>
      </div>
    </div>
  );
}

// Grand numéro de phase en contour, qui glisse plus lentement que le contenu (parallaxe)
function PhaseNumber({ n, side }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  const amp = reduce ? 0 : wide ? 90 : 22;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amp, -amp]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none relative -mb-10 flex h-24 justify-end overflow-hidden pr-1 sm:h-32 lg:absolute lg:inset-y-0 lg:z-0 lg:mb-0 lg:block lg:h-auto lg:pr-0 ${side === "left" ? "lg:-left-6" : "lg:-right-6"}`}
    >
      <motion.span
        style={{ y, opacity }}
        className="stroke-num block select-none font-brand text-[4.5rem] leading-none sm:text-[6rem] lg:pt-10 lg:text-[12rem]"
      >
        {n}
      </motion.span>
    </div>
  );
}

export default function Journey() {
  const { t, shared } = usePrefs();
  const j = t.journey;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const height = useTransform(progress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  let n = 0;
  return (
    <section id="parcours" className="section relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />
      <div className="container-site relative">
        <SectionHeader s={j} />

        <div ref={ref} className="relative">
          {/* Piste : rail éteint + tracé lumineux piloté par le scroll */}
          <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] rounded-full bg-ink/10 lg:left-1/2 lg:-translate-x-1/2" />
          <motion.div
            aria-hidden
            style={{ height }}
            className="absolute left-[19px] top-0 w-[2px] rounded-full bg-gradient-to-b from-accent/10 via-accent to-accent shadow-[0_0_14px_rgb(var(--accent)/0.7)] lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* Paquet de données qui parcourt la trajectoire */}
          <motion.div aria-hidden style={{ top: height }} className="absolute left-[20px] z-20 -translate-x-1/2 -translate-y-1/2 lg:left-1/2">
            <span className="block h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_0_5px_rgb(var(--accent)/0.2),0_0_24px_rgb(var(--accent))]" />
          </motion.div>

          {j.phases.map((ph, k) => (
            <div key={ph.id} className="relative">
              <PhaseNumber n={ph.tag.slice(-2)} side={k % 2 ? "right" : "left"} />
              <PhaseChip ph={ph} />
              <ol className="relative z-[1]">
                {ph.items.map((it) => (
                  <Row key={it.title} it={it} side={n++ % 2 === 0 ? "right" : "left"} nowLabel={j.now} logos={shared.logos} />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
