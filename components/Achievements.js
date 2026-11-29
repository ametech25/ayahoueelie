import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import CountUp from "@/components/CountUp";
import DrawIcon from "@/components/DrawIcon";

const ICONS = ["signal", "medal", "certificate", "tool", "users", "layers"];

export default function Achievements() {
  const { t } = usePrefs();
  const s = t.achievements;
  return (
    <section id="realisations" className="section relative overflow-hidden bg-soft">
      {/* Liaisons en pointillés qui circulent derrière les cartes */}
      <svg aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <path d="M-20 260 C 220 140, 380 420, 620 300 S 980 160, 1220 300" fill="none" stroke="rgb(var(--accent) / 0.28)" strokeWidth="1.5" strokeDasharray="5 6" className="dash-flow-slow" />
        <path d="M-20 470 C 260 380, 420 600, 700 480 S 1020 380, 1220 470" fill="none" stroke="rgb(var(--accent) / 0.16)" strokeWidth="1.5" strokeDasharray="5 6" className="dash-flow-slow" />
      </svg>
      <div className="container-site relative">
        <SectionHeader s={s} />
        <ul className="grid gap-4 [perspective:1400px] sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <Reveal key={it.label} delay={(i % 3) * 0.05} as="li" className="card tilt h-full p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-[2.4rem] font-bold leading-none tracking-tight text-accent">
                  <CountUp value={it.figure} />
                </p>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.06] text-link">
                  <DrawIcon name={ICONS[i % ICONS.length]} size={26} />
                </span>
              </div>
              <p className="mt-4 font-semibold">{it.label}</p>
              <p className="mt-1 text-[15px] text-ink/65">{it.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
