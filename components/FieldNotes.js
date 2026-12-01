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
                    <Cover post={p} label={j.photoTodo} className="zoom-img aspect-[4/3]" />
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
