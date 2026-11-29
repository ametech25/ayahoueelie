import Head from "next/head";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { visiblePosts } from "@/lib/posts";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Reveal, { KineticTitle } from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import { Cover, PostMeta } from "@/components/FieldNotes";
import { IconLinkedin } from "@/components/Icons";

function Photo({ ph, onOpen }) {
  const src = useAssetPath(ph.src);
  return (
    <figure className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <button type="button" onClick={() => onOpen({ src, title: ph.alt, caption: ph.caption })} className="group block w-full overflow-hidden" aria-label={ph.alt}>
        <img src={src} alt={ph.alt || ""} loading="lazy" decoding="async" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
      </button>
      {ph.caption && <figcaption className="px-3 py-2.5 text-[13px] text-white/70">{ph.caption}</figcaption>}
    </figure>
  );
}

function Quote({ text }) {
  return (
    <blockquote className="relative !my-7 border-l-2 border-azur-light pl-5">
      <span aria-hidden className="absolute -top-4 left-3 font-display text-5xl leading-none text-azur-light/40">“</span>
      <p className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">{text}</p>
    </blockquote>
  );
}

// Journal de terrain : récits des sorties, conférences et déplacements tech
export default function Journal() {
  const { t, shared } = usePrefs();
  const j = t.journal;
  const posts = visiblePosts(j.posts);
  const [open, setOpen] = useState(null);

  return (
    <>
      <Head>
        <title>{`${j.pageTitle} | Mawuflimi Élie AYAHOUÉ`}</title>
        <meta name="description" content={j.pageIntro} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar onHome={false} />
      <main id="main" className="min-h-screen bg-[#07152E] pt-[72px] text-white dark:bg-[#040D1D]">
        <header className="relative overflow-hidden border-b border-white/10">
          <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgb(102_178_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_0%,black,transparent_70%)]" />
          <div className="container-site relative py-16 sm:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-azur-light">// {j.eyebrow}</p>
            <KineticTitle as="h1" text={j.pageTitle} className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl" markClass="bg-azur/35" />
            <p className="mt-5 max-w-2xl text-lg text-white/70">{j.pageIntro}</p>
            <a href={`${shared.linkedin}/recent-activity/all/`} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[15px] font-medium text-white transition-colors hover:border-azur-light hover:text-azur-light">
              <IconLinkedin width={17} height={17} /> {j.linkedinAll}
            </a>
          </div>
        </header>

        <div className="container-site py-14 sm:py-20">
          {!posts.length && <p className="text-white/60">{j.empty}</p>}
          <ol className="relative space-y-20 border-l border-white/10 pl-6 sm:pl-10">
            {posts.map((p) => (
              <li key={p.slug} id={p.slug} className="relative scroll-mt-28">
                <span aria-hidden className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-azur-light shadow-[0_0_0_5px_rgb(102_178_255/0.15)] sm:-left-[47px]" />
                <Reveal>
                  <article>
                    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
                      <div className="overflow-hidden rounded-card border border-white/10 lg:sticky lg:top-24">
                        <Cover post={p} label={j.photoTodo} className={p.photos?.[0]?.tall ? "aspect-[4/5]" : "aspect-[4/3]"} />
                      </div>
                      <div>
                        <PostMeta post={p} />
                        <KineticTitle text={p.title} mark={false} className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl" />
                        {p.draft && <p className="mt-3 inline-block rounded-md border border-[#F5B94A]/40 px-2 py-1 font-mono text-[11px] text-[#F5B94A]">{j.draft}</p>}
                        <div className="mt-5 space-y-4 leading-relaxed text-white/80">
                          {p.body.map((b, k) => (
                            <div key={b.slice(0, 30)} className="space-y-4">
                              <p>{b}</p>
                              {p.points && p.pointsAfter === k && (
                                <ul className="space-y-2.5">
                                  {p.points.map((pt) => (
                                    <li key={pt.slice(0, 30)} className="flex gap-3">
                                      <span aria-hidden className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-azur-light" />
                                      {pt}
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {p.quote && (p.quoteAfter ?? p.body.length - 1) === k && <Quote text={p.quote} />}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {p.photos?.length > 1 && (
                      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
                        {p.photos.slice(1).map((ph) => (
                          <Photo key={ph.src} ph={ph} onOpen={setOpen} />
                        ))}
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Lightbox item={open} onClose={() => setOpen(null)} closeLabel={t.credentials.labels.close} />
      <Contact />
    </>
  );
}
