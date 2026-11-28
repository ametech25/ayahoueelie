import { useEffect, useState } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolioData";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconMenu, IconClose, IconDownload } from "@/components/Icons";

const links = [
  { href: "#projets", label: "Projets" },
  { href: "#certifications", label: "Certifications" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#initiatives", label: "Initiatives" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const cv = useAssetPath(personalInfo.cvPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-night/[0.08] bg-white/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <nav className="container-site flex h-[72px] items-center justify-between" aria-label="Navigation principale">
        <Link href="/" className="flex items-baseline gap-2 font-display text-[13px] tracking-[0.12em] text-night">
          ÉLIE <span className="text-azur">AYAHOUÉ</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[15px] text-night/70 transition-colors hover:text-azur-deep">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !py-2.5 sm:inline-flex">
            <IconDownload width={18} height={18} /> CV
          </a>
          <button
            type="button"
            className="rounded-full p-2.5 text-night lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container-site pb-6 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-night/80 hover:bg-azur-pale"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                <IconDownload width={18} height={18} /> Télécharger mon CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
