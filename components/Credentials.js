import Reveal, { SectionHeader } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";

export default function Credentials() {
  const { t } = usePrefs();
  const c = t.credentials;
  return (
    <section id="certifications" className="section bg-soft">
      <div className="container-site">
        <SectionHeader s={c} />
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card p-6 sm:p-8">
            <p className="eyebrow !text-ok">{c.obtainedTitle}</p>
            <ul className="mt-5 divide-y divide-ink/[0.07]">
              {c.obtained.map((x) => (
                <li key={x.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-semibold">{x.name}</p>
                    <p className="text-[14px] text-ink/60">{x.issuer}</p>
                  </div>
                  <p className="font-mono text-[12px] text-ink/55">
                    {x.kind} · {x.year}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-card border border-dashed border-link/35 bg-card/60 p-6 sm:p-8">
            <p className="eyebrow">{c.nextTitle}</p>
            <ol className="mt-5 space-y-5">
              {c.next.map((x, i) => (
                <li key={x.name} className="flex gap-4">
                  <span className="font-mono text-[12px] text-link">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold">{x.name}</p>
                    <p className="text-[14px] text-ink/60">{x.target}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
