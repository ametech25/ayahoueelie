import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload, IconLinkedin, IconGithub } from "@/components/Icons";
import DustCanvas from "@/components/DustCanvas";

// Apparition en CSS : visible dès le premier affichage, sans attendre le JavaScript
const fade = (d) => ({ style: { animationDelay: `${d}s` } });

// Haut de page : nom, accroche et portrait, puis la bande de repères
export default function Hero() {
  const { t, shared } = usePrefs();
  const h = t.hero;
  const cv = useAssetPath(shared.cvPath);
  const photo = useAssetPath(shared.profileImage);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <DustCanvas className="opacity-60 dark:opacity-70" />

      <div className="container-site relative grid items-center gap-12 pb-14 pt-12 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div data-dust-clear className="order-2 lg:order-1">
          <p {...fade(0)} className="hero-in flex items-start gap-2 text-[15px] font-medium text-ok">
            <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-ok" aria-hidden />
            {h.availability}
          </p>

          <h1 {...fade(0.05)} className="hero-in mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[3.6rem] lg:text-[4.2rem]">
            <span className="block">{shared.lastName}</span>
            <span className="block text-ink/80">{shared.firstName}</span>
          </h1>

          <p {...fade(0.1)} className="hero-in mt-5 text-[17px] text-ink/70">
            {h.role} · {h.school}
          </p>

          <p {...fade(0.15)} className="hero-in mt-8 max-w-xl text-[1.35rem] font-medium leading-snug sm:text-[1.6rem]">
            {h.headline}
          </p>
          <p {...fade(0.2)} className="hero-in mt-4 max-w-xl text-ink/70">
            {h.pitch}
          </p>

          <div {...fade(0.25)} className="hero-in mt-9 flex flex-wrap gap-3">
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

        <figure {...fade(0.1)} className="hero-in order-1 mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:order-2 lg:max-w-none">
          <img
            src={photo}
            alt={h.photoAlt}
            width={640}
            height={800}
            fetchpriority="high"
            decoding="async"
            className="aspect-[4/5] w-full rounded-card bg-soft object-cover object-top shadow-lift"
          />
        </figure>
      </div>

      {/* Bande de repères */}
      <div {...fade(0.3)} className="hero-in container-site relative pb-16 sm:pb-20">
        <dl className="grid grid-cols-2 rounded-card border border-ink/10 bg-card lg:grid-cols-4">
          {h.strip.map((s, k) => (
            <div key={s.k} className={`flex flex-col px-5 py-5 sm:px-6 ${k % 2 ? "border-l border-ink/10" : ""} ${k > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${k === 2 ? "lg:border-l" : ""}`}>
              <dt className="order-2 mt-1 text-[15px] leading-snug text-ink/70">{s.k}</dt>
              <dd className="order-1 text-[1.9rem] font-semibold leading-none tracking-tight sm:text-[2.2rem]">
                {String(s.v).replace(/ /g, "\u00a0")}
                {s.sup && <sup className="relative -top-[0.7em] align-baseline text-[0.5em]">{s.sup}</sup>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
