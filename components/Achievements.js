import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import CountUp from "@/components/CountUp";

export default function Achievements() {
  const { t } = usePrefs();
  const s = t.achievements;
  return (
    <section id="realisations" className="section relative overflow-hidden bg-soft">
      <div className="container-site">
        <SectionHeader s={s} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <Reveal key={it.label} delay={(i % 3) * 0.05} as="li" className="card h-full p-6 sm:p-7">
                <p className="font-display text-[2.4rem] font-bold leading-none tracking-tight text-accent">
                <CountUp value={it.figure} />
              </p>
                <p className="mt-4 font-semibold">{it.label}</p>
                <p className="mt-1 text-[15px] text-ink/65">{it.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
