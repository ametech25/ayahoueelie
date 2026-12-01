import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconArrow } from "@/components/Icons";
import Logo from "@/components/Logo";
import ToolLogo from "@/components/ToolLogo";
import { toolIcons } from "@/lib/toolIcons";

const statusStyle = {
  done: "text-ok bg-ok/[0.08]",
  ongoing: "text-link bg-link/[0.08]",
  writeup: "text-ink/70 bg-soft",
};

function ProjectCard({ p, t }) {
  const { shared } = usePrefs();
  return (
    <article className="card flex h-full flex-col p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] font-medium text-ink/60">{p.code}</p>
        <span className={`rounded px-2 py-0.5 text-[13px] font-medium ${statusStyle[p.status]}`}>
          {t.projects.status[p.status]}
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-[1.3rem] font-semibold leading-snug">{p.title}</h3>
        {p.logo && <Logo src={shared.logos[p.logo]} alt={p.logoAlt || `Logo ${p.title}`} className="h-14" />}
      </div>
      <p className="mt-3 text-ink/75">{p.summary}</p>

      <div className="mt-6">
        <p className="text-[14px] font-semibold text-ink/60">{t.ui.role}</p>
        <p className="mt-1 font-medium">{p.role}</p>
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
        <div className="mt-6 rounded-md bg-soft p-4">
          <p className="text-[14px] font-semibold text-ink/60">{t.ui.lesson}</p>
          <p className="mt-1.5 text-[15px] text-ink/80">{p.lesson}</p>
        </div>
      )}

      {p.note && <p className="mt-5 text-[14px] italic text-ink/60">{p.note}</p>}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        {p.stack.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={t.ui.techs}>
            {p.stack.map((s) => (
              <li key={s} className="tag gap-1.5">
                {toolIcons(s).map((i) => <ToolLogo key={i.t} i={i} h={16} />)}
                {s}
              </li>
            ))}
          </ul>
        )}
        {p.link && (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
            {p.linkLabel || t.ui.seeProject} <span className="link-arrow-ext"><IconArrow width={16} height={16} /></span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = usePrefs();
  return (
    <section id="projets" className="section bg-soft">
      <div className="container-site">
        <SectionHeader s={t.projects} />
        <div className="grid gap-5 lg:grid-cols-2">
          {t.projects.items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.06}>
              <ProjectCard p={p} t={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
