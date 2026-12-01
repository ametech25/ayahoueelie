import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { toolIcons } from "@/lib/toolIcons";
import ToolLogo from "@/components/ToolLogo";

// Niveau signalé par une pastille : pleine, bleue, puis cerclée
const levelStyle = [
  { dot: "bg-ink" },
  { dot: "bg-link" },
  { dot: "border-2 border-link bg-card" },
];

export default function Skills() {
  const { t } = usePrefs();
  const s = t.skills;
  return (
    <section id="competences" className="section bg-soft">
      <div className="container-site">
        <SectionHeader s={s} />
        <div className="grid gap-5 lg:grid-cols-3">
          {s.levels.map((lvl, i) => (
            <Reveal key={lvl.level} delay={i * 0.06} className="rounded-card border border-ink/10 bg-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${levelStyle[i].dot}`} />
                <h3 className="text-[1.15rem] font-semibold">{lvl.level}</h3>
              </div>
              <p className="mt-1 text-[15px] text-ink/60">{lvl.hint}</p>
              <div className="mt-6 space-y-5">
                {lvl.groups.map((g) => (
                  <div key={g.name}>
                    <p className="text-[14px] font-semibold text-ink/70">{g.name}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((x) => (
                        <li key={x} className="tag inline-flex items-center gap-1.5">
                          {toolIcons(x).map((i) => <ToolLogo key={i.t} i={i} h={15} />)}
                          {x}
                        </li>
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
