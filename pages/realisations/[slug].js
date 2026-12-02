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
import Reveal from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import { shareTags, SITE_URL } from "@/lib/share";
import { toolIcon } from "@/lib/toolIcons";
import ToolLogo from "@/components/ToolLogo";

// Une étape de campagne : visuel (agrandissable) + rôle du visuel dans la campagne
function Step({ s, n, label, zoom, onOpen, ratio = "aspect-square" }) {
  const src = useAssetPath(s.src);
  return (
    <figure className="card group flex h-full flex-col overflow-hidden">
      <button type="button" data-lb-src={src} data-lb-title={s.title} data-lb-caption={s.text} onClick={() => onOpen({ src, title: s.title, caption: s.text })} className="block overflow-hidden bg-soft" aria-label={`${zoom} : ${s.title}`}>
        <img src={src} alt={s.title} {...dims(s.src)} loading="lazy" decoding="async" className={`zoom-img ${ratio} w-full object-contain`} />
      </button>
      <figcaption className="flex flex-1 flex-col p-5">
        <p className="text-[14px] text-ink/60">
          {label} {n} · {s.tag}
        </p>
        <p className="mt-1 font-semibold">{s.title}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{s.text}</p>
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
        <meta property="og:type" content="website" />
        {shareTags({ title: `${a.pageTitle} | AYAHOUÉ Mawuflimi Élie`, description: a.intro, url: `${SITE_URL}realisations/${slug}/`, alt: t.meta.shareAlt })}
      </Head>
      <Navbar onHome={false} />
      <main id="main" className="min-h-screen pt-[72px]">
        <header className="border-b border-ink/10 bg-soft">
          <div className="container-site py-14 sm:py-20">
            <a href={homeAnchor("#initiatives")} className="link inline-flex items-center gap-2 text-[15px] no-underline">
              <span aria-hidden>←</span> {a.back}
            </a>
            <div className="mt-8 flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <p className="eyebrow">{a.eyebrow}</p>
                <h1 className="mt-3 text-[2.2rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[3rem]">{a.title}</h1>
              </div>
              {r.logo && <Logo src={shared.logos[r.logo]} alt={lang === "en" ? `${r.name} logo` : `Logo ${r.name}`} className="h-14" />}
            </div>
            <p className="mt-5 max-w-2xl text-[18px] text-ink/75">{a.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {a.facts.map((f) => (
                <li key={f} className="rounded border border-ink/15 bg-card px-3 py-1.5 text-[14px] text-ink/80">{f}</li>
              ))}
            </ul>
          </div>
        </header>

        <div className="container-site py-14 sm:py-20">
          <Reveal className="rounded-card border border-ink/10 bg-card p-6 sm:p-8">
            <h2 className="text-[1.15rem] font-semibold">{a.roleTitle}</h2>
            <ul className="mt-4 space-y-3 text-ink/80">
              {a.role.map((r) => (
                <li key={r.slice(0, 30)} className="flex gap-3">
                  <span aria-hidden className="dot" />
                  {r}
                </li>
              ))}
            </ul>
            {r.tools && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-5">
                <span className="mr-2 text-[14px] font-semibold text-ink/60">{lang === "en" ? "Tools" : "Outils"}</span>
                {r.tools.map((tl) => (
                  <span key={tl.icon + tl.fr} className="tag gap-2">
                    {toolIcon(tl.icon) && <ToolLogo i={toolIcon(tl.icon)} h={16} />} {lang === "en" ? tl.en : tl.fr}
                  </span>
                ))}
              </div>
            )}
          </Reveal>

          {a.sections.map((ev, k) => (
            <section key={ev.id} id={ev.id} aria-labelledby={`${ev.id}-t`} className="mt-20 scroll-mt-28">
              <Reveal>
                <p className="text-[14px] text-ink/60">
                  {k + 1} / {a.sections.length}
                </p>
                <h2 id={`${ev.id}-t`} className="mt-1 text-[1.75rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[2.2rem]">{ev.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ev.meta.map((m) => (
                    <li key={m} className="tag">{m}</li>
                  ))}
                </ul>
                <p className="mt-5 max-w-3xl leading-relaxed text-ink/80">{ev.text}</p>
                <p className="mt-2 max-w-3xl text-[15px] text-ink/60">{ev.identity}</p>
              </Reveal>
              <ol data-lb-group className={`mt-8 grid gap-5 ${gridFor(ev.steps.length)}`}>
                {ev.steps.map((s, i) => (
                  <Reveal as="li" key={s.src} delay={i * 0.06}>
                    <Step s={s} n={i + 1} label={a.stepLabel} zoom={a.zoom} onOpen={setOpen} ratio={ev.ratio} />
                  </Reveal>
                ))}
              </ol>
            </section>
          ))}

          {a.credits && <p className="mt-16 max-w-3xl border-l-2 border-ink/15 pl-4 text-[15px] leading-relaxed text-ink/60">{a.credits}</p>}

          <a href={homeAnchor("#initiatives")} className="btn-ghost mt-10">
            <span aria-hidden>←</span> {a.back}
          </a>
        </div>
      </main>
      <Lightbox item={open} onClose={() => setOpen(null)} closeLabel={t.credentials.labels.close} />
      <Contact />
    </>
  );
}
