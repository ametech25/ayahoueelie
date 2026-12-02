import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconMenu, IconClose, IconDownload, IconSun, IconMoon } from "@/components/Icons";
import { visiblePosts } from "@/lib/posts";
import { HOME_URL, homeAnchor } from "@/lib/links";

export function Toggles() {
  const { lang, theme, toggleLang, toggleTheme, t } = usePrefs();
  return (
    <>
      <button
        type="button"
        onClick={toggleLang}
        className="icon-btn text-[13px] font-medium"
        aria-label={`FR / EN, ${t.ui.langSwitch}`}
        title={t.ui.langSwitch}
      >
        <span className={lang === "fr" ? "text-ink" : "text-ink/60"}>FR</span>
        <span aria-hidden className="mx-1 text-ink/25">/</span>
        <span className={lang === "en" ? "text-ink" : "text-ink/60"}>EN</span>
      </button>
      <button
        type="button"
        onClick={toggleTheme}
        className="icon-btn"
        aria-label={theme === "dark" ? t.ui.toLight : t.ui.toDark}
        title={theme === "dark" ? t.ui.toLight : t.ui.toDark}
      >
        {theme === "dark" ? <IconSun width={18} height={18} /> : <IconMoon width={18} height={18} />}
      </button>
    </>
  );
}

// Section visible au milieu de l'écran (null tout en haut de page)
function useActiveSection(hrefs, enabled) {
  const [active, setActive] = useState(null);
  const key = hrefs.join(" ");
  useEffect(() => {
    if (!enabled) return;
    const targets = ["#top", ...hrefs].map((h) => document.querySelector(h)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? null : `#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key, enabled]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

// Repère de section : un seul trait qui glisse et change de largeur vers le lien de la section
// visible (ou du lien survolé), sur le principe du menu de Stripe : un même élément qui se
// déforme, plutôt que des soulignements qui apparaissent et disparaissent.
function NavLinks({ nav, onHome }) {
  const active = useActiveSection(
    nav.map((l) => l.href),
    onHome
  );
  const [hover, setHover] = useState(null);
  const [bar, setBar] = useState({ x: 0, w: 0, on: false, instant: true });
  const [tick, setTick] = useState(0);
  const ul = useRef(null);
  const target = hover ?? active;
  const labels = nav.map((l) => l.label + l.href).join("|");

  useEffect(() => {
    const onResize = () => setTick((n) => n + 1);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useLayoutEffect(() => {
    const a = target && ul.current?.querySelector(`a[data-href="${target}"]`);
    if (!a) return setBar((b) => ({ ...b, on: false }));
    const ur = ul.current.getBoundingClientRect();
    const ar = a.getBoundingClientRect();
    setBar((b) => ({ x: ar.left - ur.left, w: ar.width, on: true, instant: !b.on }));
  }, [target, tick, labels]);

  return (
    <ul ref={ul} className="relative hidden items-center gap-5 xl:flex" onMouseLeave={() => setHover(null)}>
      {nav.map((l) => (
        <li key={l.href} onMouseEnter={() => setHover(l.href)}>
          <a
            href={l.href}
            data-href={l.href}
            aria-current={active === l.href ? "location" : undefined}
            onFocus={() => setHover(l.href)}
            onBlur={() => setHover(null)}
            className={`whitespace-nowrap text-[15px] transition-colors hover:text-ink ${active === l.href ? "text-ink" : "text-ink/75"}`}
          >
            {l.label}
          </a>
        </li>
      ))}
      <li aria-hidden className="pointer-events-none absolute -bottom-[7px] left-0 h-[2px] w-full">
        <span
          className="nav-bar absolute left-0 top-0 h-full bg-ink"
          style={{
            width: bar.w,
            transform: `translateX(${bar.x}px)`,
            opacity: bar.on ? 1 : 0,
            transition: bar.instant ? "opacity 0.25s ease" : undefined,
          }}
        />
      </li>
    </ul>
  );
}

export default function Navbar({ onHome = true }) {
  const { t, shared } = usePrefs();
  const hasPosts = visiblePosts(t.journal.posts).length > 0;
  const nav = t.ui.nav
    .filter((l) => !l.needsPosts || hasPosts)
    .map((l) => ({ ...l, href: onHome ? l.href : homeAnchor(l.href) }));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const cv = useAssetPath(shared.cvPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open || !onHome ? "border-b border-ink/10 bg-surface/80 backdrop-blur-xl backdrop-saturate-150" : "bg-surface"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-card focus:px-4 focus:py-2">
        {t.ui.skip}
      </a>
      <nav className="container-site flex h-[72px] items-center justify-between gap-4" aria-label="Navigation">
        <a href={onHome ? "#top" : HOME_URL} className="whitespace-nowrap text-[17px] font-semibold tracking-[-0.01em] text-ink">
          AYAHOUÉ <span className="hidden font-normal 2xl:inline">Mawuflimi </span>Élie
        </a>

        <NavLinks nav={nav} onHome={onHome} />

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <Toggles />
          </div>
          <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !py-2.5 sm:inline-flex">
            <IconDownload width={18} height={18} /> {t.ui.cv}
          </a>
          <button
            type="button"
            className="icon-btn xl:hidden"
            aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container-site pb-6 xl:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-ink/80 hover:bg-soft">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 sm:hidden">
            <Toggles />
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary ml-auto !py-2.5">
              <IconDownload width={18} height={18} /> {t.ui.downloadCv}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
