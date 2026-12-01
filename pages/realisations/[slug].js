import Head from "next/head";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { homeAnchor } from "@/lib/links";
import { realisations } from "@/data/realisations";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Logo from "@/components/Logo";
import Reveal, { KineticTitle } from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import { toolIcon } from "@/lib/toolIcons";

// Une étape de campagne : visuel (agrandissable) + rôle du visuel dans la campagne
function Step({ s, n, label, zoom, onOpen, ratio = "aspect-square" }) {
  const src = useAssetPath(s.src);
  return (
    <figure className="spot tilt flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => onOpen({ src, title: s.title, caption: s.text })}
        className="group block overflow-hidden bg-black/30"
        aria-label={`${zoom} : ${s.title}`}
      >
        <img src={src} alt={s.title} {...dims(s.src)} loading="lazy" decoding="async" className={`${ratio} w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]`} />
      </button>
      <figcaption className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-azur-light">
          {label} {String(n).padStart(2, "0")} · {s.tag}
        </p>
        <p className="mt-2 font-semibold text-white">{s.title}</p>
        <p className="mt-2 text-[14px] leading-relaxed text-white/70">{s.text}</p>
      </figcaption>
    </figure>
  );
}

// Une page par association (voir data/realisations.js), générée au build
export async function getStaticPaths() {
  return { paths: Object.keys(realisations).map((slug) => ({ params: { slug } })), fallback: false };
}
export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

const gridFor = (n) => (n % 4 === 0 ? "md:grid-cols-2 xl:grid-cols-4" : n <= 2 ? "md:grid-cols-2" : "md:grid-cols-3");

// Logo d'outil (Photoshop, Illustrator) en une couleur
function ToolMark({ k }) {
  const i = toolIcon(k);
  if (!i) return null;
  const [, , w, h] = i.vb.split(" ").map(Number);
  return (
    <svg aria-hidden viewBox={i.vb} width={Math.round((16 * w) / h)} height={16} className="shrink-0 fill-current">
      {i.d.map((d, n) => <path key={n} d={d} />)}
    </svg>
  );
}

export default function RealisationPage({ slug }) {
  const { t, shared, lang } = usePrefs();
  const r = realisations[slug];
  const a = r[lang] || r.fr;
  const [open, setOpen] = useState(null);

  return (
    <>
      <Head>
        <title>{`${a.pageTitle} | AYAHOUÉ Mawuflimi Élie`}</title>
        <meta name="description" content={a.intro} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar onHome={false} />
      <main id="main" className="min-h-screen bg-[#07152E] pt-[72px] text-white dark:bg-[#040D1D]">
        <header className="relative overflow-hidden border-b border-white/10">
          <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgb(102_178_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_0%,black,transparent_70%)]" />
          <div className="container-site relative py-16 sm:py-24">
            <a href={homeAnchor("#initiatives")} className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-azur-light">
              <span aria-hidden>←</span> {a.back}
            </a>
            <div className="mt-8 flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-azur-light">// {a.eyebrow}</p>
              {r.logo && <Logo src={shared.logos[r.logo]} alt={lang === "en" ? `${r.name} logo` : `Logo ${r.name}`} className="h-14" />}
            </div>
            <KineticTitle as="h1" text={a.title} className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl" markClass="bg-azur/35" />
            <p className="mt-5 max-w-2xl text-lg text-white/75">{a.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {a.facts.map((f) => (
                <li key={f} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[12px] text-white/80">{f}</li>
              ))}
            </ul>
          </div>
        </header>

        <div className="container-site py-14 sm:py-20">
          <Reveal className="spot tilt rounded-card border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.16em] text-azur-light">{a.roleTitle}</h2>
            <ul className="mt-4 space-y-3 text-white/80">
              {a.role.map((r) => (
                <li key={r.slice(0, 30)} className="flex gap-3">
                  <span aria-hidden className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-azur-light" />
                  {r}
                </li>
              ))}
            </ul>
            {r.tools && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                <span className="mr-2 font-mono text-[12px] uppercase tracking-[0.16em] text-white/60">{lang === "en" ? "Tools" : "Outils"}</span>
                {r.tools.map((tl) => (
                  <span key={tl.icon + tl.fr} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[12px] text-white/85">
                    <ToolMark k={tl.icon} /> {lang === "en" ? tl.en : tl.fr}
                  </span>
                ))}
              </div>
            )}
          </Reveal>

          {a.sections.map((ev, k) => (
            <section key={ev.id} id={ev.id} aria-labelledby={`${ev.id}-t`} className="mt-20 scroll-mt-28">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/60">{String(k + 1).padStart(2, "0")} / {String(a.sections.length).padStart(2, "0")}</p>
                <h2 id={`${ev.id}-t`} className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-4xl">{ev.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ev.meta.map((m) => (
                    <li key={m} className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[12px] text-white/80">{m}</li>
                  ))}
                </ul>
                <p className="mt-5 max-w-3xl leading-relaxed text-white/80">{ev.text}</p>
                <p className="mt-2 max-w-3xl text-[14px] text-white/60">{ev.identity}</p>
              </Reveal>
              <ol className={`mt-8 grid gap-5 ${gridFor(ev.steps.length)}`}>
                {ev.steps.map((s, i) => (
                  <Reveal as="li" key={s.src} delay={i * 0.06}>
                    <Step s={s} n={i + 1} label={a.stepLabel} zoom={a.zoom} onOpen={setOpen} ratio={ev.ratio} />
                  </Reveal>
                ))}
              </ol>
            </section>
          ))}

          {a.credits && <p className="mt-16 max-w-3xl border-l-2 border-white/15 pl-4 text-[14px] leading-relaxed text-white/60">{a.credits}</p>}

          <a href={homeAnchor("#initiatives")} className="btn mt-10 inline-flex items-center gap-2 border border-white/20 text-white hover:border-azur-light hover:text-azur-light">
            <span aria-hidden>←</span> {a.back}
          </a>
        </div>
      </main>
      <Lightbox item={open} onClose={() => setOpen(null)} closeLabel={t.credentials.labels.close} />
      <Contact />
    </>
  );
}
