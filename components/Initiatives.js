import Link from "next/link";
import Reveal, { SectionHeader } from "@/components/Reveal";
import { initiatives, events, behanceProjects } from "@/data/portfolioData";
import { IconArrow } from "@/components/Icons";

export default function Initiatives() {
  return (
    <section id="initiatives" className="section bg-azur-pale/40">
      <div className="container-site">
        <SectionHeader
          index="05"
          eyebrow="Initiatives & engagements"
          title="Au-delà des cours"
          intro="Communication, représentation et veille technologique : des responsabilités qui complètent la formation technique."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {initiatives.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05} className="card flex flex-col p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-night/50">{it.role}</p>
              <h3 className="mt-2 text-lg font-semibold">{it.title}</h3>
              <p className="mt-2 text-[15px] text-night/70">{it.text}</p>
              {it.link && (
                <a href={it.link} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[15px]">
                  {it.linkLabel} <IconArrow width={16} height={16} />
                </a>
              )}
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="card p-6">
            <h3 className="eyebrow">Événements de l'écosystème</h3>
            <ul className="mt-4 space-y-3">
              {events.map((e) => (
                <li key={e} className="flex gap-3 text-[15px]">
                  <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-azur" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="card p-6">
            <h3 className="eyebrow">Design graphique</h3>
            <p className="mt-3 text-[15px] text-night/70">
              Affiches et supports de communication pour des événements tech et étudiants (ESATIC, IT Connect, Semaine de l'Innovation).
              Une compétence de communication, au service de la vulgarisation.
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {behanceProjects.map((b) => (
                <li key={b.href}>
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
                    Behance — {b.title} <IconArrow width={16} height={16} />
                  </a>
                </li>
              ))}
              <li>
                <Link href="/creations" className="link inline-flex items-center gap-1 text-[15px]">
                  Sélection sur ce site <IconArrow width={16} height={16} />
                </Link>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
