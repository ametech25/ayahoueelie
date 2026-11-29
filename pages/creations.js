import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconArrow, IconClose } from "@/components/Icons";
import { Toggles } from "@/components/Navbar";

function Thumb({ crea, lang, onOpen }) {
  const src = useAssetPath(crea.image);
  return (
    <button
      type="button"
      onClick={() => onOpen({ title: crea[lang], src })}
      className="card group block w-full overflow-hidden text-left transition-shadow hover:shadow-lift"
    >
      <div className="aspect-[4/5] overflow-hidden bg-soft">
        <img src={src} alt={crea[lang]} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">{crea.cat[lang]}</p>
        <p className="mt-1 font-medium leading-snug">{crea[lang]}</p>
      </div>
    </button>
  );
}

export default function Creations() {
  const { t, shared, lang } = usePrefs();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <Head>
        <title>{`${t.creationsPage.title} | AYAHOUÉ Mawuflimi Élie`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="container-site py-12 sm:py-20">
        <div className="flex items-center justify-between gap-4">
          <Link href="/#initiatives" className="link text-[15px] no-underline">{t.ui.back}</Link>
          <div className="flex items-center gap-2"><Toggles /></div>
        </div>
        <h1 className="mt-10 font-display text-3xl font-bold tracking-tight sm:text-5xl">{t.creationsPage.title}</h1>
        <p className="mt-4 max-w-2xl text-ink/70">{t.creationsPage.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {shared.behance.map((b) => (
            <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
              Behance · {b[lang]} <IconArrow width={16} height={16} />
            </a>
          ))}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shared.creations.map((c) => (
            <Thumb key={c.id} crea={c} lang={lang} onOpen={setOpen} />
          ))}
        </div>
      </main>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <button type="button" aria-label={t.creationsPage.close} className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-night" onClick={() => setOpen(null)}>
            <IconClose />
          </button>
          <img src={open.src} alt={open.title} className="max-h-[88vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
