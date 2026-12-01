import Head from "next/head";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { homeAnchor } from "@/lib/links";
import { ace } from "@/data/ace";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Logo from "@/components/Logo";
import Reveal, { KineticTitle } from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";

// Une étape de campagne : visuel (agrandissable) + rôle du visuel dans la campagne
function Step({ s, n, label, zoom, onOpen }) {
  const src = useAssetPath(s.src);
  return (
    <figure className="spot tilt flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => onOpen({ src, title: s.title, caption: s.text })}
        className="group block overflow-hidden bg-black/30"
        aria-label={`${zoom} : ${s.title}`}
      >
        <img src={src} alt={s.title} {...dims(s.src)} loading="lazy" decoding="async" className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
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

export default function AcePage() {
  const { t, shared, lang } = usePrefs();
  const a = ace[lang] || ace.fr;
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
              <Logo src={shared.logos.ace} alt={lang === "en" ? "ACE logo" : "Logo de l'ACE"} className="h-14" />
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
          </Reveal>

          {a.events.map((ev, k) => (
            <section key={ev.id} id={ev.id} aria-labelledby={`${ev.id}-t`} className="mt-20 scroll-mt-28">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/60">{String(k + 1).padStart(2, "0")} / {String(a.events.length).padStart(2, "0")}</p>
                <h2 id={`${ev.id}-t`} className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-4xl">{ev.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ev.meta.map((m) => (
                    <li key={m} className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[12px] text-white/80">{m}</li>
                  ))}
                </ul>
                <p className="mt-5 max-w-3xl leading-relaxed text-white/80">{ev.text}</p>
                <p className="mt-2 max-w-3xl text-[14px] text-white/60">{ev.identity}</p>
              </Reveal>
              <ol className="mt-8 grid gap-5 md:grid-cols-3">
                {ev.steps.map((s, i) => (
                  <Reveal as="li" key={s.src} delay={i * 0.06}>
                    <Step s={s} n={i + 1} label={a.stepLabel} zoom={a.zoom} onOpen={setOpen} />
                  </Reveal>
                ))}
              </ol>
            </section>
          ))}

          <p className="mt-16 max-w-3xl border-l-2 border-white/15 pl-4 text-[14px] leading-relaxed text-white/60">{a.credits}</p>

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
