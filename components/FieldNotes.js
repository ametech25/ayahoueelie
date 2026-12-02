import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { visiblePosts } from "@/lib/posts";
import { JOURNAL_URL } from "@/lib/links";
import { IconPin, IconChevronLeft, IconChevronRight } from "@/components/Icons";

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

// Section d'accueil : carrousel des événements, sur le modèle des témoignages clients
// d'AWS. Une grande diapo au centre, les voisines visibles sur les bords (cliquables),
// un contrôle « ‹ 1/8 › » ; boucle, clavier et balayage. Aucun défilement automatique.
function Slide({ post, d, active, jump, j, onPick, n, k }) {
  const src = useAssetPath(post.photos?.[0]?.src || "/images/favicon-ea.svg");
  const near = Math.abs(d) <= 1;
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${k + 1} ${j.of} ${n}`}
      aria-hidden={active ? undefined : true}
      className="ev-slide"
      data-active={active ? "" : undefined}
      data-jump={jump ? "" : undefined}
      style={{ "--d": d, visibility: near ? "visible" : "hidden" }}
      onClick={active ? undefined : (e) => (e.preventDefault(), onPick())}
    >
      <a href={`${JOURNAL_URL}#${post.slug}`} tabIndex={active ? 0 : -1} className="group relative block h-full w-full overflow-hidden rounded-[4px] bg-night text-white">
        {post.photos?.length ? (
          <img
            src={src}
            alt={post.photos[0].alt || post.title}
            {...dims(post.photos[0].src)}
            loading={Math.abs(d) <= 1 ? "eager" : "lazy"}
            decoding="async"
            style={{ objectPosition: post.photos[0].pos || "50% 40%" }}
            className="ev-img absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,21,46,0.15)_0%,rgba(7,21,46,0)_35%,rgba(7,21,46,0.55)_65%,rgba(7,21,46,0.92)_100%)]" />
        <span aria-hidden className="ev-dim absolute inset-0 bg-night" />
        <span className="absolute left-5 top-5 rounded-[3px] bg-night/80 px-2 py-1 text-[12px] font-medium tracking-wide text-white backdrop-blur-sm sm:left-8 sm:top-7">
          {post.category}
        </span>
        <span className="absolute inset-x-5 bottom-6 block sm:inset-x-8 sm:bottom-8">
          <span className="block text-[14px] text-white/80">
            {post.dateLabel} · {post.place}
          </span>
          <span className="mt-2 block max-w-3xl text-[1.35rem] font-semibold leading-tight sm:text-[1.75rem]">{post.title}</span>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium">
            {j.readStory} <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </span>
      </a>
    </div>
  );
}

export default function FieldNotes() {
  const { t } = usePrefs();
  const j = t.journal;
  const posts = visiblePosts(j.posts);
  const n = posts.length;
  const [idx, setIdx] = useState(0);
  const last = useRef(0); // diapo active au rendu précédent
  const touch = useRef(null);
  useEffect(() => {
    last.current = idx;
  }, [idx]);
  if (!n) return null;

  const go = (step) => setIdx((i) => (i + step + n) % n);
  // Position de chaque diapo par rapport à l'active, en boucle : -1 à gauche, +1 à droite
  const offset = (k) => {
    let d = (k - idx + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };
  const before = last.current;
  const jump = (k) => {
    // Une diapo qui fait le tour (d'un bord à l'autre) ne doit pas traverser l'écran
    let a = (k - before + n) % n;
    if (a > n / 2) a -= n;
    return Math.abs(offset(k) - a) > 1;
  };

  return (
    <section id="terrain" className="section overflow-hidden" aria-roledescription="carousel" aria-label={j.title}>
      <div className="container-site">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-3">{j.eyebrow}</p>
            <h2 className="h2">{j.title}</h2>
            <p className="mt-4 text-[18px] text-ink/70">{j.intro}</p>
          </Reveal>
          <a href={JOURNAL_URL} className="link inline-flex items-center gap-1 text-[15px] font-medium">
            {j.all} <span aria-hidden className="link-arrow">→</span>
          </a>
        </div>
      </div>

      <Reveal>
        <div
          className="ev-track relative"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {posts.map((p, k) => (
            <Slide key={p.slug} post={p} k={k} n={n} j={j} d={offset(k)} active={k === idx} jump={jump(k)} onPick={() => go(offset(k))} />
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center rounded-[4px] bg-ink text-surface">
            <button type="button" onClick={() => go(-1)} aria-label={j.prevEvent} title={j.prevEvent} className="inline-flex h-9 w-10 items-center justify-center rounded-l-[4px] transition-colors hover:bg-white/10">
              <IconChevronLeft width={18} height={18} />
            </button>
            <span aria-live="polite" className="min-w-[3.25rem] text-center text-[14px] font-semibold tabular-nums">
              {idx + 1}/{n}
            </span>
            <button type="button" onClick={() => go(1)} aria-label={j.nextEvent} title={j.nextEvent} className="inline-flex h-9 w-10 items-center justify-center rounded-r-[4px] transition-colors hover:bg-white/10">
              <IconChevronRight width={18} height={18} />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
