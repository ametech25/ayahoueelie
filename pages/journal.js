import Head from "next/head";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { visiblePosts } from "@/lib/posts";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";
import { shareTags, SITE_URL } from "@/lib/share";
import { Cover, PostMeta } from "@/components/FieldNotes";

function Photo({ ph, onOpen }) {
  const src = useAssetPath(ph.src);
  return (
    <figure className="mb-4 break-inside-avoid overflow-hidden rounded-card border border-ink/10 bg-card">
      <button type="button" data-lb-src={src} data-lb-title={ph.alt || ""} data-lb-caption={ph.caption || ""} onClick={() => onOpen({ src, title: ph.alt, caption: ph.caption })} className="block w-full" aria-label={ph.alt}>
        <img src={src} alt={ph.alt || ""} {...dims(ph.src)} loading="lazy" decoding="async" className="h-auto w-full" />
      </button>
      {ph.caption && <figcaption className="px-3 py-2.5 text-[14px] text-ink/70">{ph.caption}</figcaption>}
    </figure>
  );
}

function Quote({ text }) {
  return (
    <blockquote className="!my-7 border-l-2 border-link pl-5">
      <p className="text-lg font-medium leading-snug sm:text-xl">{text}</p>
    </blockquote>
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
        <title>{`${j.pageTitle} | AYAHOUÉ Mawuflimi Élie`}</title>
        <meta name="description" content={j.pageIntro} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        {shareTags({ title: `${j.pageTitle} | AYAHOUÉ Mawuflimi Élie`, description: j.pageIntro, url: `${SITE_URL}journal/`, alt: t.meta.shareAlt })}
      </Head>
      <Navbar onHome={false} />
      <main id="main" className="min-h-screen pt-[72px]">
        <header className="border-b border-ink/10 bg-soft">
          <div className="container-site py-16 sm:py-20">
            <p className="eyebrow">{j.eyebrow}</p>
            <h1 className="mt-3 text-[2.4rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[3.2rem]">{j.pageTitle}</h1>
            <p className="mt-4 max-w-2xl text-[18px] text-ink/70">{j.pageIntro}</p>
          </div>
        </header>

        <div className="container-site py-14 sm:py-20">
          {!posts.length && <p className="text-ink/60">{j.empty}</p>}
          <ol className="divide-y divide-ink/10">
            {posts.map((p, i) => (
              <li key={p.slug} id={p.slug} className="scroll-mt-28 py-14 first:pt-0">
                <Reveal>
                  <article>
                    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
                      <div className="overflow-hidden rounded-card border border-ink/10 lg:sticky lg:top-24">
                        <Cover post={p} priority={i === 0} label={j.photoTodo} className={p.photos?.[0]?.tall ? "aspect-[4/5]" : "aspect-[4/3]"} />
                      </div>
                      <div>
                        <PostMeta post={p} />
                        <h2 className="mt-2 text-[1.6rem] font-semibold leading-snug tracking-[-0.01em] sm:text-[1.9rem]">{p.title}</h2>
                        {p.draft && <p className="mt-3 inline-block rounded bg-[#FFF4E0] px-2 py-1 text-[13px] font-medium text-[#7A4A00]">{j.draft}</p>}
                        <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
                          {p.body.map((b, k) => (
                            <div key={b.slice(0, 30)} className="space-y-4">
                              <p>{b}</p>
                              {p.points && p.pointsAfter === k && (
                                <ul className="space-y-2.5">
                                  {p.points.map((pt) => (
                                    <li key={pt.slice(0, 30)} className="flex gap-3">
                                      <span aria-hidden className="dot" />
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
                      <div data-lb-group className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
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
