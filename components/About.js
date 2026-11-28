import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";

// À propos : récit à gauche, « terminal » de profil à droite
export default function About() {
  const { t } = usePrefs();
  const a = t.about;

  return (
    <section id="apropos" className="section !pt-12 sm:!pt-16">
      <div className="container-site">
        <SectionHeader s={a} />

        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="space-y-5 text-[18px] leading-relaxed text-ink/80">
            {a.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="overflow-hidden rounded-card border border-ink/10 bg-[#07152E] text-[#E6F1FF] shadow-lift dark:bg-[#040D1D]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-azur" />
              <span className="ml-3 font-mono text-[12px] text-white/50">~/elie/{a.terminalTitle}</span>
            </div>
            <div className="relative space-y-4 p-5 font-mono text-[13px] leading-relaxed sm:p-6">
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-azur/[0.06] to-transparent" />
              <p>
                <span className="text-azur-light">elie@esatic</span>
                <span className="text-white/40">:~$</span> ./{a.terminalTitle}
              </p>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5">
                {a.facts.map((f) => (
                  <div key={f.k} className="contents">
                    <dt className="text-white/45">{f.k}</dt>
                    <dd className="text-white">{f.v}</dd>
                  </div>
                ))}
                <dt className="text-white/45">{a.languagesTitle.toLowerCase()}</dt>
                <dd className="text-white">{a.languages.map((l) => `${l.name} (${l.level.split(",")[0]})`).join(" · ")}</dd>
              </dl>
              <div>
                <p className="text-white/45">{a.interestsTitle.toLowerCase()}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {a.interests.map((i) => (
                    <li key={i} className="rounded-md border border-white/15 px-2 py-1 text-[12px] text-white/85">{i}</li>
                  ))}
                </ul>
              </div>
              <p>
                <span className="text-azur-light">elie@esatic</span>
                <span className="text-white/40">:~$</span>{" "}
                <span aria-hidden className="inline-block h-4 w-2 translate-y-[3px] animate-blink bg-azur-light" />
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
