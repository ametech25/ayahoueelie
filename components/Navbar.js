import { useEffect, useState } from "react";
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

        <ul className="hidden items-center gap-5 xl:flex">
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="whitespace-nowrap text-[15px] text-ink/75 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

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
