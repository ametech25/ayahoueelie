import { useState } from "react";
import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { dims } from "@/lib/imageSizes";
import Lightbox from "@/components/Lightbox";
import Logo from "@/components/Logo";
import { IconArrow, IconShield } from "@/components/Icons";

function CertCard({ c, labels, onOpen }) {
  const src = useAssetPath(c.image || "/images/favicon-ea.svg");
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      {c.image ? (
        <button type="button" data-lb-src={src} data-lb-title={c.name} data-lb-caption={`${c.name} · ${c.issuer} · ${c.date}`} onClick={() => onOpen({ src, title: c.name, caption: `${c.name} · ${c.issuer} · ${c.date}` })} className="relative block aspect-[3/2] overflow-hidden border-b border-ink/[0.08] bg-white max-sm:hidden" aria-label={`${labels.view} : ${c.name}`}>
          <img src={src} alt="" {...dims(c.image)} loading="lazy" decoding="async" className="zoom-img h-full w-full object-cover object-center" />
          <span className="absolute bottom-3 right-3 rounded bg-night/85 px-2.5 py-1 text-[13px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{labels.view}</span>
        </button>
      ) : (
        <div className="flex aspect-[3/2] items-center justify-center border-b border-ink/[0.08] bg-soft text-link max-sm:hidden">
          <IconShield width={40} height={40} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[13px] font-medium text-ok">{c.kind}</p>
        <h3 className="mt-2 font-semibold leading-snug">{c.name}</h3>
        <p className="mt-1 text-[14px] text-ink/65">
          {c.issuer}
          {c.via && <span className="block text-ink/60">{c.via}</span>}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <span className="text-[14px] text-ink/60">{c.date}</span>
          {c.image && (
            <button type="button" onClick={() => onOpen({ src, title: c.name, caption: `${c.name} · ${c.issuer} · ${c.date}` })} className="link inline-flex items-center gap-1 text-[14px] sm:hidden">
              {labels.view}
            </button>
          )}
          {c.verify ? (
            <a href={c.verify} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[14px]">
              {labels.verify} <span className="link-arrow-ext"><IconArrow width={14} height={14} /></span>
            </a>
          ) : c.id ? (
            <span className="max-w-[60%] truncate text-[13px] text-ink/60" title={c.id}>
              {labels.id} {c.id}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Credentials() {
  const { t, shared } = usePrefs();
  const c = t.credentials;
  const [open, setOpen] = useState(null);
  return (
    <section id="certifications" className="section">
      <div className="container-site">
        <SectionHeader s={c} />
        <h3 className="mb-5 text-[1.15rem] font-semibold">{c.obtainedTitle}</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.obtained.map((x, i) => (
            <Reveal key={x.name} delay={(i % 4) * 0.05} className="h-full">
              <CertCard c={x} labels={c.labels} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-12 rounded-card bg-soft p-6 sm:p-8">
          <h3 className="text-[1.15rem] font-semibold">{c.nextTitle}</h3>
          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {c.next.map((x, i) => (
              <li key={x.name} className="flex gap-4">
                <span className="text-[15px] font-semibold text-ink/40">{i + 1}</span>
                <div>
                  {x.logos && (
                    <div className="mb-3 flex items-center gap-2">
                      {x.logos.map((k) => (
                        // Le mot ORACLE est très large : on le réduit, tuile de même hauteur que les autres
                        <Logo key={k} src={shared.logos[k]} alt="" className={k === "oracle" ? "h-3.5" : "h-7"} tile={k === "oracle" ? "py-[13px]" : ""} />
                      ))}
                    </div>
                  )}
                  <p className="font-semibold">{x.name}</p>
                  <p className="text-[14px] text-ink/60">{x.target}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} closeLabel={c.labels.close} />
    </section>
  );
}
