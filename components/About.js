import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import Logo from "@/components/Logo";

const dotStyle = {
  edu: "border-ink/30 bg-card",
  exp: "border-link bg-card",
  lead: "border-accent bg-card",
  now: "border-accent bg-accent ring-4 ring-accent/20",
};

export default function About() {
  const { t, shared } = usePrefs();
  const a = t.about;

  return (
    <section id="apropos" className="section !pt-10 sm:!pt-14">
      <div className="container-site">
        <SectionHeader s={a} />

        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal className="space-y-5 text-[18px] leading-relaxed text-ink/80">
              {a.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.06} className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3">{a.languagesTitle}</h3>
                <ul className="space-y-2 text-[15px]">
                  {a.languages.map((l) => (
                    <li key={l.name}>
                      <span className="font-semibold">{l.name}</span>
                      <span className="block text-ink/60">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-3">{a.interestsTitle}</h3>
                <ul className="flex flex-wrap gap-2">
                  {a.interests.map((i) => (
                    <li key={i} className="tag">{i}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <h3 className="eyebrow mb-6">{a.storyTitle}</h3>
            <ol className="relative space-y-7 border-l border-ink/10 pl-7">
              {a.story.map((s) => (
                <li key={s.year + s.title} className="relative">
                  <span aria-hidden className={`absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 ${dotStyle[s.kind]}`} />
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/50">{s.year}</p>
                  <p className={`mt-0.5 font-semibold leading-snug ${s.kind === "now" ? "text-lg" : ""}`}>{s.title}</p>
                  <p className="text-[15px] text-ink/65">{s.org}</p>
                  {s.text && <p className="mt-1 text-[15px] text-ink/75">{s.text}</p>}
                  {s.logo && (
                    <div className="mt-3">
                      <Logo src={shared.logos[s.logo]} alt="Logo ESATIC" className="h-9" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
