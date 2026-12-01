import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconArrow } from "@/components/Icons";
import Logo from "@/components/Logo";
import { realisationUrl } from "@/lib/links";

export default function Initiatives() {
  const { t, shared } = usePrefs();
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
              {it.page && (
                <a href={realisationUrl(it.page)} className="btn mt-5 inline-flex w-fit items-center gap-2 border border-link/40 text-link hover:border-link hover:bg-soft">
                  {it.pageLabel} <span aria-hidden>→</span>
                </a>
              )}
              {it.link && (
                <a href={it.link === "channel" ? shared.ameTechChannel : it.link} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[15px]">
                  {it.linkLabel} <IconArrow width={16} height={16} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
