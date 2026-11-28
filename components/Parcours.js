import Reveal, { SectionHeader } from "@/components/Reveal";
import { education, experience, languages } from "@/data/portfolioData";

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="eyebrow mb-6">{title}</h3>
      <ol className="relative space-y-8 border-l border-night/10 pl-7">
        {items.map((it) => (
          <li key={it.title} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 ${
                it.current ? "border-azur bg-azur" : "border-night/30 bg-white"
              }`}
            />
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-night/50">{it.period}</p>
            <p className="mt-1 text-lg font-semibold leading-snug">{it.title}</p>
            <p className="text-[15px] text-night/65">{it.org}</p>
            {it.detail && <p className="mt-2 text-[15px] text-night/75">{it.detail}</p>}
            {it.tasks && (
              <ul className="mt-3 space-y-2 text-[15px] text-night/75">
                {it.tasks.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-azur" />
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Parcours() {
  return (
    <section id="parcours" className="section">
      <div className="container-site">
        <SectionHeader index="04" eyebrow="Parcours" title="Formation et expérience" />
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Timeline title="Formation" items={education} />
          </Reveal>
          <Reveal delay={0.08}>
            <Timeline title="Expérience" items={experience} />
            <div className="mt-12">
              <h3 className="eyebrow mb-4">Langues</h3>
              <ul className="space-y-2">
                {languages.map((l) => (
                  <li key={l.name} className="flex flex-wrap justify-between gap-2 border-b border-night/[0.07] pb-2 text-[15px]">
                    <span className="font-semibold">{l.name}</span>
                    <span className="text-night/65">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
