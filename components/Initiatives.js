import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconArrow } from "@/components/Icons";
import Logo from "@/components/Logo";

export default function Initiatives() {
  const { t, shared, lang } = usePrefs();
  const s = t.initiatives;
  return (
    <section id="initiatives" className="section">
      <div className="container-site">
        <SectionHeader s={s} />

        <div className="grid gap-5 [perspective:1400px] sm:grid-cols-2">
          {s.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 2) * 0.05} className={`card tilt flex flex-col p-6 ${i === 0 ? "sm:col-span-2" : ""}`}>
              <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/60">{it.role}</p>
                  <h3 className="mt-2 text-lg font-semibold">{it.title}</h3>
                </div>
                {it.logo && <Logo src={shared.logos[it.logo]} alt={`Logo ${it.title}`} />}
              </div>
              <p className="mt-2 text-[15px] text-ink/70">{it.text}</p>
              {it.link && (
                <a href={it.link === "channel" ? shared.ameTechChannel : it.link} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[15px]">
                  {it.linkLabel} <IconArrow width={16} height={16} />
                </a>
              )}
            </Reveal>
          ))}

          <Reveal delay={0.05} className={`card tilt p-6 ${s.items.length % 2 ? "sm:col-span-2" : ""}`}>
            <h3 className="eyebrow">{s.designTitle}</h3>
            <p className="mt-3 text-[15px] text-ink/70">{s.designText}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {shared.behance.map((b) => (
                <li key={b.href}>
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
                    Behance · {b[lang]} <IconArrow width={16} height={16} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
