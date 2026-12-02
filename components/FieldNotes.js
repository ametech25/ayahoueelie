import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { visiblePosts } from "@/lib/posts";
import { JOURNAL_URL } from "@/lib/links";
import { IconPin } from "@/components/Icons";

// Photo de couverture, ou cadre « photo à ajouter » pour un brouillon
export function Cover({ post, label, className = "aspect-[4/3]", priority = false }) {
  const src = useAssetPath(post.photos?.[0]?.src || "/images/favicon-ea.svg");
  if (post.photos?.length) {
    return (
      <img
        src={src}
        alt={post.photos[0].alt || post.title}
        {...dims(post.photos[0].src)}
        loading={priority ? "eager" : "lazy"}
        fetchpriority={priority ? "high" : undefined}
        decoding="async"
        style={{ objectPosition: post.photos[0].pos || "50% 50%" }}
        className={`w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`flex w-full items-center justify-center bg-soft ${className}`}>
      <span className="text-[14px] text-ink/60">{label}</span>
    </div>
  );
}

// Couverture qui fait défiler les photos de l'événement : fondu lent et léger zoom (à la
// manière des diaporamas d'Apple). Les photos suivantes ne se chargent qu'une fois la carte
// à l'écran ; pause au survol, hors écran ou onglet masqué ; rien ne bouge avec « réduire
// les animations » ou l'économiseur de données.
const SLIDE_MS = 4800;
const MAX_SLIDES = 4;

function Slide({ photo, on, first, title }) {
  const src = useAssetPath(photo.src);
  return (
    <img
      src={src}
      alt={first ? photo.alt || title : ""}
      aria-hidden={first ? undefined : true}
      {...dims(photo.src)}
      loading={first ? "lazy" : "eager"}
      decoding="async"
      data-on={on ? "" : undefined}
      style={{ objectPosition: photo.pos || "50% 50%" }}
      className={`slide absolute inset-0 h-full w-full object-cover ${first ? "slide-first" : ""}`}
    />
  );
}

export function SlideCover({ post, label, offset = 0 }) {
  const photos = (post.photos || []).slice(0, MAX_SLIDES);
  const box = useRef(null);
  const [live, setLive] = useState(false); // les photos suivantes sont montées
  const [idx, setIdx] = useState(0);
  const paused = useRef(true);
  const hovered = useRef(false);

  useEffect(() => {
    if (photos.length < 2) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
    if (still) return;
    let timer;
    const io = new IntersectionObserver(
      ([e]) => {
        paused.current = !e.isIntersecting;
        if (e.isIntersecting) setLive(true);
      },
      { threshold: 0.4 }
    );
    io.observe(box.current);
    const start = setTimeout(() => {
      timer = setInterval(() => {
        if (!paused.current && !hovered.current && !document.hidden) setIdx((i) => (i + 1) % photos.length);
      }, SLIDE_MS);
    }, offset);
    return () => {
      io.disconnect();
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [photos.length, offset]);

  if (!photos.length) return <Cover post={post} label={label} />;
  return (
    <div
      ref={box}
      className="relative aspect-[4/3] overflow-hidden bg-soft"
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
    >
      {photos.map((ph, k) =>
        k === 0 || live ? <Slide key={ph.src} photo={ph} on={k === idx} first={k === 0} title={post.title} /> : null
      )}
    </div>
  );
}

export function PostMeta({ post, hideCategory = false }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-ink/60">
      {!hideCategory && <span className="font-medium text-link">{post.category}</span>}
      <span>{post.dateLabel}</span>
      <span className="inline-flex items-center gap-1">
        <IconPin width={13} height={13} /> {post.place}
      </span>
    </p>
  );
}

// Section d'accueil « Sur le terrain » : les dernières sorties, sur fond nuit
export default function FieldNotes() {
  const { t } = usePrefs();
  const j = t.journal;
  const posts = visiblePosts(j.posts).slice(0, 3);
  if (!posts.length) return null;

  return (
    <section id="terrain" className="section">
      <div className="container-site">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-3">{j.eyebrow}</p>
            <h2 className="h2">{j.title}</h2>
            <p className="mt-4 text-[18px] text-ink/70">{j.intro}</p>
          </Reveal>
          <a href={JOURNAL_URL} className="btn-ghost">
            {j.all} <span aria-hidden className="link-arrow">→</span>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <a href={`${JOURNAL_URL}#${p.slug}`} className="card group block h-full overflow-hidden">
                <div className="relative overflow-hidden">
                  <div className="reveal-img">
                    <div className="zoom-img">
                      <SlideCover post={p} label={j.photoTodo} offset={i * 1600} />
                    </div>
                  </div>
                  <span className="absolute left-3 top-3 rounded bg-white/85 px-2 py-0.5 text-[13px] font-medium text-night backdrop-blur-sm">{p.category}</span>
                </div>
                <div className="p-5">
                  <PostMeta post={p} hideCategory />
                  <h3 className="mt-2 text-[1.15rem] font-semibold leading-snug group-hover:text-link">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-ink/70">{p.excerpt}</p>
                  {p.draft && <p className="mt-4 text-[13px] font-medium text-[#9A5B00]">{j.draft}</p>}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
