import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload, IconLinkedin, IconGithub } from "@/components/Icons";
import DustCanvas from "@/components/DustCanvas";

// Apparition en CSS : visible dès le premier affichage, sans attendre le JavaScript.
// Le texte passe du flou au net, l'un après l'autre (Linear, Apple) ; le portrait reste net.
const fade = (d) => ({ style: { animationDelay: `${d}s` } });

// Profondeur au défilement : le portrait descend un peu moins vite que le texte
function useDepth(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      el.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

// Haut de page : bandeau bleu, nom et accroche à gauche, portrait détouré posé sur le bas
// du bandeau à droite ; puis la bande de repères.
// Chiffre qui compte jusqu'à sa valeur quand il apparaît (seulement les grands nombres :
// compter jusqu'à 4 n'apporte rien). La valeur finale est toujours dans la page (rendu
// serveur, lecteurs d'écran) ; on ne repart de zéro que si le chiffre n'a pas encore été vu.
function CountUp({ value }) {
  const raw = String(value);
  const m = raw.match(/^(\D*?)(\d{1,3}(?:[ ,.\u00a0\u202f]\d{3})+|\d+)(\D*)$/);
  const target = m ? Number(m[2].replace(/\D/g, "")) : NaN;
  const sep = m ? (m[2].match(/\D/) || [""])[0] : "";
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  const [shown, setShown] = useState(raw);
  const ref = useRef(null);

  useEffect(() => {
    if (!(target >= 10) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && performance.now() > 1500) return; // déjà vu : on ne touche à rien
    setShown(`${m[1]}${fmt(0)}${m[3]}`);
    let raf = 0;
    let wait = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1400);
        const e = 1 - Math.pow(2, -10 * p); // décélération forte, comme un compteur qui ralentit
        setShown(`${m[1]}${fmt(p === 1 ? target : Math.round(target * e))}${m[3]}`);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      wait = setTimeout(run, 350);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(wait);
      cancelAnimationFrame(raf);
    };
  }, [raw]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {shown}
      </span>
      <span className="sr-only">{raw}</span>
    </>
  );
}

export default function Hero() {
  const { t, shared } = usePrefs();
  const h = t.hero;
  const cv = useAssetPath(shared.cvPath);
  const photo = useAssetPath(shared.heroImage);
  const portrait = useRef(null);
  useDepth(portrait);

  return (
    <section id="top" className="pt-[72px]">
      <div className="relative overflow-hidden bg-[linear-gradient(115deg,#07152E_0%,#0A2A5C_48%,#0066CC_100%)] text-white">
        {/* Halo derrière le portrait */}
        <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(102_178_255/0.35),transparent)] max-lg:bottom-[-160px] max-lg:right-1/2 max-lg:top-auto max-lg:translate-x-1/2 max-lg:translate-y-0" />
        <DustCanvas tone="light" className="opacity-70" />

        <div className="container-site relative grid gap-10 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 lg:pt-16">
          <div data-dust-clear className="pb-4 lg:self-center lg:pb-20">
            <p {...fade(0)} className="hero-blur flex items-start gap-2 text-[15px] font-medium text-[#7EE2A8]">
              <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#7EE2A8]" aria-hidden />
              {h.availability}
            </p>

            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[3.6rem] lg:text-[4.2rem]">
              <span {...fade(0.08)} className="hero-blur block">{shared.lastName}</span>
              <span {...fade(0.16)} className="hero-blur block text-white/85">{shared.firstName}</span>
            </h1>

            <p {...fade(0.28)} className="hero-blur mt-8 max-w-xl text-[1.35rem] font-medium leading-snug sm:text-[1.6rem]">
              {h.headline}
            </p>
            <p {...fade(0.36)} className="hero-blur mt-4 max-w-xl text-white/80">
              {h.pitch}
            </p>

            <div {...fade(0.44)} className="hero-in mt-9 flex flex-wrap gap-3">
              <a href={cv} target="_blank" rel="noopener noreferrer" className="btn bg-white text-night hover:bg-azur-pale">
                <IconDownload width={18} height={18} /> {t.ui.downloadCv}
              </a>
              <a href={shared.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:border-white hover:bg-white/10">
                <IconLinkedin width={18} height={18} /> LinkedIn
              </a>
              <a href={shared.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:border-white hover:bg-white/10">
                <IconGithub width={18} height={18} /> GitHub
              </a>
            </div>
          </div>

          {/* Portrait détouré, posé sur le bas du bandeau */}
          <figure {...fade(0.2)} className="hero-photo relative flex justify-center self-end lg:justify-end">
            <img
              src={photo}
              alt={h.photoAlt}
              width={717}
              height={1399}
              ref={portrait}
              fetchpriority="high"
              decoding="async"
              className="h-[380px] w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] sm:h-[460px] lg:h-[600px]"
            />
          </figure>
        </div>
      </div>

      {/* Bande de repères */}
      <div {...fade(0.5)} className="hero-in container-site relative pb-16 pt-10 sm:pb-20 sm:pt-12">
        <dl className="grid grid-cols-2 rounded-card border border-ink/10 bg-card lg:grid-cols-4">
          {h.strip.map((s, k) => (
            <div key={s.k} className={`flex flex-col px-5 py-5 sm:px-6 ${k % 2 ? "border-l border-ink/10" : ""} ${k > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${k === 2 ? "lg:border-l" : ""}`}>
              <dt className="order-2 mt-1 text-[15px] leading-snug text-ink/70">{s.k}</dt>
              <dd className="order-1 text-[1.9rem] font-semibold leading-none tracking-tight sm:text-[2.2rem]">
                <CountUp value={String(s.v).replace(/ /g, "\u00a0")} />
                {s.sup && <sup className="relative -top-[0.7em] align-baseline text-[0.5em]">{s.sup}</sup>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
