import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { visualCreations, behanceProjects } from "@/data/portfolioData";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconArrow, IconClose } from "@/components/Icons";

function Thumb({ crea, onOpen }) {
  const src = useAssetPath(crea.image);
  return (
    <button
      type="button"
      onClick={() => onOpen({ ...crea, src })}
      className="card group block w-full overflow-hidden text-left transition-shadow hover:shadow-lift"
    >
      <div className="aspect-[4/5] overflow-hidden bg-azur-pale">
        <img src={src} alt={crea.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-night/50">{crea.category}</p>
        <p className="mt-1 font-medium leading-snug">{crea.title}</p>
      </div>
    </button>
  );
}

export default function Creations() {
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
        <title>Design graphique — Élie AYAHOUÉ</title>
        <meta name="description" content="Sélection de supports de communication conçus par Élie AYAHOUÉ pour des événements tech et étudiants." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="container-site py-16 sm:py-24">
        <Link href="/#initiatives" className="link text-[15px] no-underline">← Retour au portfolio</Link>
        <h1 className="mt-8 font-display text-2xl tracking-tight sm:text-4xl">
          Design <span className="text-azur">graphique</span>
        </h1>
        <p className="mt-4 max-w-2xl text-night/70">
          Une sélection de supports conçus pour des événements tech et étudiants. Le portfolio complet est sur Behance.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {behanceProjects.map((b) => (
            <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
              Behance — {b.title} <IconArrow width={16} height={16} />
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visualCreations.map((c) => (
            <Thumb key={c.id} crea={c} onOpen={setOpen} />
          ))}
        </div>
      </main>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <button type="button" aria-label="Fermer" className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-night" onClick={() => setOpen(null)}>
            <IconClose />
          </button>
          <img src={open.src} alt={open.title} className="max-h-[88vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
