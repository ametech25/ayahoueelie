import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconTarget } from "@/components/Icons";

export default function Goals() {
  const { t } = usePrefs();
  const g = t.goals;
  return (
    <section id="objectifs" className="section">
      <div className="container-site">
        <SectionHeader s={g} />

        <ol className="grid gap-4 lg:grid-cols-3">
          {g.horizons.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06} as="li" className={`card relative h-full p-6 sm:p-7 ${i === 2 ? "border-accent/40" : ""}`}>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/50">{h.when}</p>
                  <span className="font-display text-[13px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{h.title}</h3>
                <ul className="mt-5 space-y-3 text-[15px] text-ink/80">
                  {h.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span aria-hidden className="dot" />
                      {it}
                    </li>
                  ))}
                </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} className="mt-5 flex flex-col gap-4 rounded-card bg-night p-7 text-white sm:flex-row sm:items-center sm:p-9 dark:border dark:border-white/10 dark:bg-card">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azur-light/15 text-azur-light">
            <IconTarget width={24} height={24} />
          </span>
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-azur-light">{g.missionTitle}</p>
            <p className="mt-1 font-display text-lg font-medium leading-snug sm:text-xl">{g.mission}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
