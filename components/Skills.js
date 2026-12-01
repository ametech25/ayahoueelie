import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { toolIcons } from "@/lib/toolIcons";

const H = 14; // hauteur des logos (px)
function ToolMark({ i }) {
  const [, , w, h] = i.vb.split(" ").map(Number);
  return (
    <svg aria-hidden viewBox={i.vb} width={Math.round((H * w) / h)} height={H} className="shrink-0 fill-current text-ink/70" fillRule={i.e ? "evenodd" : undefined}>
      {i.d.map((d, k) => <path key={k} d={d} />)}
    </svg>
  );
}

const levelStyle = [
  { dot: "bg-ink", box: "border-ink/10" },
  { dot: "bg-link", box: "border-ink/10" },
  { dot: "border-2 border-link bg-card", box: "border-dashed border-link/35" },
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
            <Reveal key={lvl.level} delay={i * 0.06} className={`spot tilt rounded-card border bg-card p-6 shadow-soft sm:p-7 ${levelStyle[i].box}`}>
              <div className="flex items-center gap-3">
                <span aria-hidden className={`h-3 w-3 rounded-full ${levelStyle[i].dot}`} />
                <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.06em]">{lvl.level}</h3>
              </div>
              <p className="mt-2 text-[14px] text-ink/60">{lvl.hint}</p>
              <div className="mt-6 space-y-5">
                {lvl.groups.map((g) => (
                  <div key={g.name}>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/60">{g.name}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((x) => (
                        <li key={x} className="tag inline-flex items-center gap-1.5">
                          {toolIcons(x).map((i) => <ToolMark key={i.t} i={i} />)}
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
