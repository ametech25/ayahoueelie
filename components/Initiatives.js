import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { IconArrow } from "@/components/Icons";
import Logo from "@/components/Logo";
import { realisationUrl } from "@/lib/links";

export default function Initiatives() {
  const { t, shared } = usePrefs();
  const s = t.initiatives;
  return (
    <section id="initiatives" className="section bg-soft">
      <div className="container-site">
        <SectionHeader s={s} />

        <div className="grid gap-5 sm:grid-cols-2">
          {s.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 2) * 0.05} className={`card flex flex-col p-6 sm:p-7 ${i === 0 ? "sm:col-span-2" : ""}`}>
              <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
                <div>
                  <h3 className="text-[1.15rem] font-semibold leading-snug">{it.title}</h3>
                  <p className="mt-1 text-[15px] text-ink/60">{it.role}</p>
                </div>
                {it.logo && <Logo src={shared.logos[it.logo]} alt={it.logoAlt || `Logo ${it.title}`} />}
              </div>
              <p className="mt-3 text-[15px] text-ink/75">{it.text}</p>
              {it.page && (
                <a href={realisationUrl(it.page)} className="link mt-5 inline-flex w-fit items-center gap-1 text-[15px]">
                  {it.pageLabel} <span aria-hidden className="link-arrow">→</span>
                </a>
              )}
              {it.link && (
                <a href={it.link === "channel" ? shared.ameTechChannel : it.link} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[15px]">
                  {it.linkLabel} <span className="link-arrow-ext"><IconArrow width={16} height={16} /></span>
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
