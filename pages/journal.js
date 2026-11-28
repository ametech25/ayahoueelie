import Head from "next/head";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { visiblePosts } from "@/lib/posts";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import { Cover, PostMeta } from "@/components/FieldNotes";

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

// Journal de terrain : récits des sorties, conférences et déplacements tech
export default function Journal() {
  const { t } = usePrefs();
  const j = t.journal;
  const posts = visiblePosts(j.posts);
  const [open, setOpen] = useState(null);

  return (
    <>
      <Head>
        <title>{`${j.pageTitle} — Mawuflimi Élie AYAHOUÉ`}</title>
        <meta name="description" content={j.pageIntro} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar onHome={false} />
      <main id="main" className="min-h-screen bg-[#07152E] pt-[72px] text-white dark:bg-[#040D1D]">
        <header className="relative overflow-hidden border-b border-white/10">
          <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgb(102_178_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_0%,black,transparent_70%)]" />
          <div className="container-site relative py-16 sm:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-azur-light">// {j.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">{j.pageTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/70">{j.pageIntro}</p>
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
                    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
                      <div className="overflow-hidden rounded-card border border-white/10">
                        <Cover post={p} label={j.photoTodo} className="aspect-[4/5] lg:h-full lg:aspect-auto" />
                      </div>
                      <div>
                        <PostMeta post={p} />
                        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h2>
                        {p.draft && <p className="mt-3 inline-block rounded-md border border-[#F5B94A]/40 px-2 py-1 font-mono text-[11px] text-[#F5B94A]">{j.draft}</p>}
                        <div className="mt-5 space-y-4 leading-relaxed text-white/80">
                          {p.body.map((b) => (
                            <p key={b.slice(0, 30)}>{b}</p>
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
