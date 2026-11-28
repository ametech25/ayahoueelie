import Reveal, { SectionHeader } from "@/components/Reveal";
import { projects } from "@/data/portfolioData";
import { IconArrow } from "@/components/Icons";

const statusStyle = {
  Terminé: "text-ok border-ok/25 bg-ok/[0.06]",
  "En cours": "text-azur-deep border-azur-deep/25 bg-azur-pale",
  "Write-up en préparation": "text-night/70 border-night/15 bg-white",
};

function ProjectCard({ p, featured }) {
  return (
    <article className={`card flex h-full flex-col p-6 sm:p-8 transition-shadow duration-300 hover:shadow-lift ${featured ? "lg:col-span-2" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-night/50">{p.code}</p>
        <span className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${statusStyle[p.status] || statusStyle["En cours"]}`}>
          {p.status}
        </span>
      </div>

      <h3 className={`mt-4 font-display tracking-tight ${featured ? "text-2xl" : "text-xl"}`}>{p.title}</h3>
      <p className="mt-3 text-night/75">{p.summary}</p>

      <div className={`mt-6 grid gap-6 ${featured ? "md:grid-cols-2" : ""}`}>
        <div>
          <p className="eyebrow !text-night/50">Mon rôle</p>
          <p className="mt-1.5 font-semibold">{p.role}</p>
          <ul className="mt-3 space-y-2 text-[15px] text-night/75">
            {p.contributions.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-azur" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {p.lesson && (
          <div className="rounded-xl border-l-2 border-azur bg-azur-pale/60 p-4">
            <p className="eyebrow !text-night/50">Ce que j'en retiens</p>
            <p className="mt-1.5 text-[15px] text-night/80">{p.lesson}</p>
          </div>
        )}
      </div>

      {p.note && <p className="mt-5 text-[14px] italic text-night/55">{p.note}</p>}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {p.stack.map((s) => (
            <li key={s} className="tag">{s}</li>
          ))}
        </ul>
        {p.link && (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
            {p.linkLabel || "Voir le projet"} <IconArrow width={16} height={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projets" className="section bg-azur-pale/40">
      <div className="container-site">
        <SectionHeader
          index="01"
          eyebrow="Projets"
          title="Ce que j'ai construit, et ce que j'y ai appris"
          intro="Projets académiques menés en équipe et labs personnels. Pour chacun : le contexte, mon rôle réel et ce qu'il démontre."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.06}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
