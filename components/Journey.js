import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import Logo from "@/components/Logo";
import { IconPin } from "@/components/Icons";

// Parcours en trois étapes, à la manière d'un CV : l'étape à gauche, les dates et le détail à droite.

// Noms des structures, pour le texte alternatif des logos
const ORG = { esatic: "ESATIC", it13: "IT13", ccd: "CCD", a2e: "A2E", ace: "ACE", ametech: "AMÉ TECH", dntic: "DNTIC", paradigm: "Paradigm Initiative", waveguards: "WaveGuards", ci: "Club Informatique", cisco: "Cisco", eburnikan: "EBURNI-KAN", ecowas: "ECOWAS CTF" };

function Item({ it, nowLabel, logos }) {
  const isNow = it.kind === "now";
  const marks = it.logos || (it.logo ? [it.logo] : []);
  return (
    <li className="grid gap-x-8 gap-y-2 border-t border-ink/10 py-6 sm:grid-cols-[150px_minmax(0,1fr)]">
      <div className="text-[15px] text-ink/60">
        <p className="font-medium">{it.year}</p>
        {isNow && (
          <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-ok">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" /> {nowLabel}
          </p>
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h4 className="text-[1.1rem] font-semibold leading-snug">{it.title}</h4>
            <p className="mt-1 text-[15px] text-ink/65">{it.org}</p>
          </div>
          {marks.length === 1 && <Logo src={logos[marks[0]]} alt={`Logo ${ORG[marks[0]] || marks[0]}`} className="h-8" />}
        </div>
        {it.text && <p className="mt-3 max-w-2xl text-[15px] text-ink/75">{it.text}</p>}
        {marks.length > 1 && (
          <ul className="mt-4 flex flex-wrap items-center gap-2">
            {marks.map((k) => (
              <li key={k}>
                <Logo src={logos[k]} alt={`Logo ${ORG[k] || k}`} className="h-7" />
              </li>
            ))}
          </ul>
        )}
        {it.places && (
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink/65">
            {it.places.map((pl) => (
              <li key={pl} className="inline-flex items-center gap-1.5">
                <IconPin width={14} height={14} className="text-ink/40" /> {pl}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Journey() {
  const { t, shared } = usePrefs();
  const j = t.journey;
  return (
    <section id="parcours" className="section">
      <div className="container-site">
        <SectionHeader s={j} />
        <div className="space-y-14">
          {j.phases.map((ph) => (
            <Reveal key={ph.id} className="grid gap-x-12 gap-y-4 lg:grid-cols-[220px_minmax(0,1fr)]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <h3 className="text-[1.3rem] font-semibold">{ph.label}</h3>
                <p className="mt-1 text-[15px] text-ink/60">{ph.period}</p>
              </div>
              <ol className="border-b border-ink/10">
                {ph.items.map((it) => (
                  <Item key={it.title} it={it} nowLabel={j.now} logos={shared.logos} />
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
