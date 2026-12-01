import Reveal, { KineticTitle } from "@/components/Reveal";
import Scramble from "@/components/Scramble";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import { visiblePosts } from "@/lib/posts";
import { JOURNAL_URL } from "@/lib/links";
import { IconArrow, IconPin } from "@/components/Icons";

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
    <div className={`relative flex w-full items-center justify-center overflow-hidden bg-[#0B1E3D] ${className}`}>
      <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgb(102_178_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
      <span className="relative rounded-full border border-dashed border-azur-light/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-azur-light">{label}</span>
    </div>
  );
}

export function PostMeta({ post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
      <span className="text-azur-light">{post.category}</span>
      <span className="text-white/55">{post.dateLabel}</span>
      <span className="inline-flex items-center gap-1 text-white/60">
        <IconPin width={12} height={12} /> {post.place}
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
    <section id="terrain" className="section relative overflow-hidden bg-[#07152E] text-white dark:bg-[#040D1D]">
      <div aria-hidden className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgb(102_178_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="container-site relative">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-azur-light">
              <span className="text-white/55">[{j.index}]</span>
              <span className="text-white/55">//</span>
              <Scramble text={j.eyebrow} />
              <span aria-hidden className="inline-block h-3 w-1.5 animate-blink bg-azur-light" />
            </p>
            <KineticTitle text={j.title} className="font-display text-[1.6rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.1rem]" markClass="bg-azur/35" />
            <p className="mt-4 text-white/70">{j.intro}</p>
          </Reveal>
          <a href={JOURNAL_URL} className="btn border border-white/20 text-white hover:border-azur-light hover:text-azur-light">
            {j.all} <IconArrow width={16} height={16} />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <a href={`${JOURNAL_URL}#${p.slug}`} className="spot tilt group block h-full overflow-hidden rounded-card border border-white/10 bg-white/[0.03] transition-colors hover:border-azur-light/50">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <Cover post={p} label={j.photoTodo} />
                  </div>
                </div>
                <div className="p-5">
                  <PostMeta post={p} />
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-white/70">{p.excerpt}</p>
                  {p.draft && <p className="mt-4 font-mono text-[11px] text-[#F5B94A]">{j.draft}</p>}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
