import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { IconClose, IconChevronLeft, IconChevronRight } from "@/components/Icons";

// Visionneuse plein écran, à la manière d'Apple Photos : l'image grandit depuis sa vignette,
// on passe d'une image à l'autre (flèches, clavier, balayage), et elle revient à sa place
// à la fermeture. Les vignettes portent data-lb-src (et data-lb-title / data-lb-caption) ;
// un conteneur data-lb-group regroupe celles qu'on peut faire défiler ensemble.

const EASE = "cubic-bezier(0.2, 0, 0, 1)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => (window.CSS?.escape ? window.CSS.escape(s) : s.replace(/"/g, '\\"'));
const thumbOf = (src) => document.querySelector(`[data-lb-src="${esc(src)}"]`);

function groupOf(item) {
  const el = thumbOf(item.src);
  const root = el?.closest("[data-lb-group]");
  if (!root) return { list: [item], index: 0 };
  const list = [...root.querySelectorAll("[data-lb-src]")].map((b) => ({
    src: b.dataset.lbSrc,
    title: b.dataset.lbTitle || "",
    caption: b.dataset.lbCaption || "",
  }));
  return { list, index: Math.max(0, list.findIndex((x) => x.src === item.src)) };
}

// Zone réellement occupée par l'image dans sa vignette (object-contain laisse des marges)
function visibleRect(img) {
  const r = img.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  if (getComputedStyle(img).objectFit !== "contain" || !img.naturalWidth) return r;
  const ratio = img.naturalWidth / img.naturalHeight;
  const w = Math.min(r.width, r.height * ratio);
  const h = w / ratio;
  return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
}

// Transformation qui pose la grande image exactement sur sa vignette
function flipTo(src, big) {
  const thumb = thumbOf(src)?.querySelector("img");
  const a = thumb && visibleRect(thumb);
  const b = big.getBoundingClientRect();
  const inView = a && a.top < window.innerHeight && a.top + a.height > 0;
  if (!a || !b.width || !inView) return null;
  const s = a.width / b.width;
  const dx = a.left + a.width / 2 - (b.left + b.width / 2);
  const dy = a.top + a.height / 2 - (b.top + b.height / 2);
  return { thumb, transform: `translate(${dx}px, ${dy}px) scale(${s})` };
}

export default function Lightbox({ item, onClose, closeLabel = "Fermer" }) {
  const { t } = usePrefs();
  const [g, setG] = useState(null); // { list, index }
  const dir = useRef(0); // sens du dernier changement d'image (-1, 0, 1)
  const imgRef = useRef(null);
  const bgRef = useRef(null);
  const chromeRef = useRef(null);
  const closeBtn = useRef(null);
  const closing = useRef(false);
  const touch = useRef(null);

  // Ouverture : on retrouve le groupe de la vignette cliquée
  useLayoutEffect(() => {
    if (!item) return setG(null);
    closing.current = false;
    dir.current = 0;
    setG(groupOf(item));
  }, [item]);

  const cur = g?.list[g.index];

  // Animation d'entrée (depuis la vignette) ou de changement d'image (glissement)
  useLayoutEffect(() => {
    const big = imgRef.current;
    if (!big || !cur) return;
    const run = () => {
      if (reduced()) return;
      const opts = { duration: 450, easing: EASE, fill: "backwards" };
      if (dir.current === 0) {
        const f = flipTo(cur.src, big);
        bgRef.current?.animate({ opacity: [0, 1] }, { duration: 260, easing: "ease-out" });
        chromeRef.current?.animate({ opacity: [0, 1] }, { duration: 300, delay: 180, easing: "ease-out", fill: "backwards" });
        if (f) {
          f.thumb.style.visibility = "hidden";
          big.animate({ transform: [f.transform, "none"] }, opts).finished.finally(() => (f.thumb.style.visibility = ""));
        } else {
          big.animate({ opacity: [0, 1], transform: ["scale(0.96)", "none"] }, opts);
        }
      } else {
        big.animate({ opacity: [0, 1], transform: [`translateX(${dir.current * 40}px)`, "none"] }, { duration: 320, easing: EASE, fill: "backwards" });
      }
    };
    if (big.complete) run();
    else big.addEventListener("load", run, { once: true });
  }, [cur?.src]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (g && dir.current === 0) closeBtn.current?.focus({ preventScroll: true });
  }, [g]);

  // Fermeture : l'image retourne à sa vignette, puis la visionneuse disparaît
  const close = useCallback(() => {
    if (closing.current || !cur) return;
    closing.current = true;
    const big = imgRef.current;
    const finish = () => {
      thumbOf(cur.src)?.focus({ preventScroll: true });
      onClose();
    };
    if (!big || reduced()) return finish();
    const f = flipTo(cur.src, big);
    const opts = { duration: 320, easing: EASE, fill: "forwards" };
    bgRef.current?.animate({ opacity: [1, 0] }, { duration: 300, easing: "ease-in", fill: "forwards" });
    chromeRef.current?.animate({ opacity: [1, 0] }, { duration: 150, fill: "forwards" });
    let anim;
    if (f) {
      f.thumb.style.visibility = "hidden";
      anim = big.animate({ transform: ["none", f.transform] }, opts);
      anim.finished.finally(() => (f.thumb.style.visibility = ""));
    } else {
      anim = big.animate({ opacity: [1, 0], transform: ["none", "scale(0.96)"] }, opts);
    }
    anim.finished.then(finish, finish);
  }, [cur, onClose]);

  const go = useCallback(
    (step) => {
      if (!g || g.list.length < 2 || closing.current) return;
      dir.current = step;
      setG((x) => ({ ...x, index: (x.index + step + x.list.length) % x.list.length }));
    },
    [g]
  );

  useEffect(() => {
    if (!g) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [g, close, go]);

  if (!item || !cur) return null;
  const many = g.list.length > 1;
  const btn = "inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-white/10 text-white transition-colors hover:bg-white/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cur.title}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-10"
      onClick={close}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div ref={bgRef} aria-hidden className="absolute inset-0 bg-night/90 backdrop-blur-sm" />

      <figure className="relative flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img
          ref={imgRef}
          key={cur.src}
          src={cur.src}
          alt={cur.title}
          className="max-h-[78vh] w-auto max-w-[min(92vw,1100px)] rounded-[4px] object-contain shadow-lift will-change-transform"
        />
        <figcaption ref={chromeRef} className="mt-3 flex max-w-2xl items-baseline justify-center gap-3 text-center text-[14px] text-white/80">
          {cur.caption && <span>{cur.caption}</span>}
          {many && (
            <span className="shrink-0 tabular-nums text-white/55">
              {g.index + 1} / {g.list.length}
            </span>
          )}
        </figcaption>
      </figure>

      <div onClick={(e) => e.stopPropagation()}>
        <button ref={closeBtn} type="button" aria-label={closeLabel} title={closeLabel} className={`absolute right-4 top-4 ${btn}`} onClick={close}>
          <IconClose />
        </button>
        {many && (
          <>
            <button type="button" aria-label={t.ui.prev} title={t.ui.prev} className={`absolute bottom-4 left-4 sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2 ${btn}`} onClick={() => go(-1)}>
              <IconChevronLeft />
            </button>
            <button type="button" aria-label={t.ui.next} title={t.ui.next} className={`absolute bottom-4 right-4 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2 ${btn}`} onClick={() => go(1)}>
              <IconChevronRight />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
