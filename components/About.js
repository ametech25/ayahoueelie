import Reveal, { SectionHeader } from "@/components/Reveal";
import ManifestoQuote from "@/components/Manifesto";
import Logo from "@/components/Logo";
import Flag from "@/components/Flags";
import { IconUsers } from "@/components/Icons";
import { usePrefs } from "@/lib/prefs";

// À propos : récit personnel à gauche, rôles et engagements à droite
export default function About() {
  const { t, shared } = usePrefs();
  const a = t.about;

  return (
    <section id="apropos" className="section">
      <div className="container-site">
        <SectionHeader s={a} />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal className="space-y-5 text-[18px] leading-relaxed text-ink/80">
              {a.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            <ManifestoQuote />

            <Reveal className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-[15px] font-semibold">{a.languagesTitle}</h3>
                <ul className="space-y-2 text-[15px]">
                  {a.languages.map((l) => (
                    <li key={l.name} className="flex items-start gap-3">
                      <Flag code={l.flag} width="24" height="16" className="mt-1 shrink-0 rounded-[2px] ring-1 ring-ink/15" />
                      <span>
                        <span className="font-medium">{l.name}</span>
                        <span className="block text-ink/60">{l.level}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-[15px] font-semibold">{a.interestsTitle}</h3>
                <ul className="flex flex-wrap gap-2">
                  {a.interests.map((i) => (
                    <li key={i} className="tag">{i}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="self-start rounded-card border border-ink/10 bg-soft p-6 sm:p-8">
            <h3 className="text-[15px] font-semibold">{a.rolesTitle}</h3>
            {["esatic", "outside"].map((scope) => (
              <div key={scope} className="mt-5">
                <p className="text-[14px] text-ink/60">{a.rolesScopes[scope]}</p>
                <ul className="mt-1 divide-y divide-ink/10">
                  {a.orbit
                    .filter((r) => r.scope === scope)
                    .map((r) => (
                      <li key={r.label} className="flex items-center gap-4 py-2.5">
                        {r.logo ? (
                          <Logo src={shared.logos[r.logo]} alt="" className="h-6" tile="w-12 justify-center" />
                        ) : (
                          <span className="inline-flex h-[38px] w-12 shrink-0 items-center justify-center rounded-md border border-ink/10 bg-white text-[#0066CC]">
                            <IconUsers width={18} height={18} />
                          </span>
                        )}
                        <span className="text-[15px]">{r.label}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
