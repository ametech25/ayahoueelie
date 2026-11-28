import Reveal, { SectionHeader } from "@/components/Reveal";
import { skillLevels } from "@/data/portfolioData";

const levelStyle = [
  { dot: "bg-night", ring: "border-night/10" },
  { dot: "bg-azur-deep", ring: "border-night/10" },
  { dot: "bg-white border-2 border-azur-deep", ring: "border-dashed border-azur-deep/35" },
];

export default function Skills() {
  return (
    <section id="competences" className="section bg-azur-pale/40">
      <div className="container-site">
        <SectionHeader
          index="03"
          eyebrow="Compétences"
          title="Classées par niveau réel, pas par pourcentage"
          intro="Une jauge à 80 % ne dit rien. Ce classement indique où chaque compétence a été mise en pratique."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {skillLevels.map((lvl, i) => (
            <Reveal key={lvl.level} delay={i * 0.06} className={`rounded-card border bg-white p-6 shadow-soft sm:p-7 ${levelStyle[i].ring}`}>
              <div className="flex items-center gap-3">
                <span aria-hidden className={`h-3 w-3 rounded-full ${levelStyle[i].dot}`} />
                <h3 className="font-display text-[15px] uppercase tracking-[0.08em]">{lvl.level}</h3>
              </div>
              <p className="mt-2 text-[14px] text-night/60">{lvl.hint}</p>

              <div className="mt-6 space-y-5">
                {lvl.groups.map((g) => (
                  <div key={g.name}>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-night/50">{g.name}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <li key={s} className="tag">{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
