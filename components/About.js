import Reveal, { SectionHeader } from "@/components/Reveal";
import Orbit from "@/components/Orbit";
import ManifestoQuote from "@/components/Manifesto";
import { usePrefs } from "@/lib/prefs";

// À propos : récit personnel à gauche, portrait entouré de ses rôles à droite
export default function About() {
  const { t } = usePrefs();
  const a = t.about;

  return (
    <section id="apropos" className="section !pt-12 sm:!pt-16">
      <div className="container-site">
        <SectionHeader s={a} />

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal className="space-y-5 text-[18px] leading-relaxed text-ink/80">
              {a.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            <ManifestoQuote />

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

          <Reveal delay={0.1}>
            <Orbit />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
