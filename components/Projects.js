import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconArrow } from "@/components/Icons";
import Logo from "@/components/Logo";

const statusStyle = {
  done: "text-ok border-ok/25 bg-ok/[0.07]",
  ongoing: "text-link border-link/25 bg-soft",
  writeup: "text-ink/70 border-ink/15 bg-card",
};

function ProjectCard({ p, t }) {
  const { shared } = usePrefs();
  return (
    <article className="card tilt flex h-full flex-col p-6 transition-shadow duration-300 hover:shadow-lift sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink/60">{p.code}</p>
        <span className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${statusStyle[p.status]}`}>
          {t.projects.status[p.status]}
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
        {p.logo && <Logo src={shared.logos[p.logo]} alt={p.logoAlt || `Logo ${p.title}`} className="h-14" />}
      </div>
      <p className="mt-3 text-ink/75">{p.summary}</p>

      <div className="mt-6">
        <p className="eyebrow !text-ink/60">{t.ui.role}</p>
        <p className="mt-1.5 font-semibold">{p.role}</p>
        <ul className="mt-3 space-y-2 text-[15px] text-ink/75">
          {p.contributions.map((c) => (
            <li key={c} className="flex gap-3">
              <span aria-hidden className="dot" />
              {c}
            </li>
          ))}
        </ul>
      </div>

      {p.lesson && (
        <div className="mt-6 rounded-xl border-l-2 border-accent bg-soft p-4">
          <p className="eyebrow !text-ink/60">{t.ui.lesson}</p>
          <p className="mt-1.5 text-[15px] text-ink/80">{p.lesson}</p>
        </div>
      )}

      {p.note && <p className="mt-5 text-[14px] italic text-ink/60">{p.note}</p>}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        {p.stack.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={t.ui.techs}>
            {p.stack.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>
        )}
        {p.link && (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
            {p.linkLabel || t.ui.seeProject} <IconArrow width={16} height={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = usePrefs();
  return (
    <section id="projets" className="section">
      <div className="container-site">
        <SectionHeader s={t.projects} />
        <div className="grid gap-5 lg:grid-cols-2">
          {t.projects.items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.06} className="[perspective:1400px]">
              <ProjectCard p={p} t={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
