import Reveal, { SectionHeader } from "@/components/Reveal";
import { credentials } from "@/data/portfolioData";

export default function Credentials() {
  return (
    <section id="certifications" className="section">
      <div className="container-site">
        <SectionHeader
          index="02"
          eyebrow="Certifications & formations"
          title="Un parcours de certification construit étape par étape"
          intro="Chaque badge correspond à un cours terminé. Ce qui est prévu est présenté comme tel."
        />

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card p-6 sm:p-8">
            <p className="eyebrow !text-ok">Obtenu</p>
            <ul className="mt-5 divide-y divide-night/[0.07]">
              {credentials.obtained.map((c) => (
                <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-[14px] text-night/60">{c.issuer}</p>
                  </div>
                  <p className="font-mono text-[12px] text-night/55">
                    {c.kind} · {c.year}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-card border border-dashed border-azur-deep/35 bg-azur-pale/40 p-6 sm:p-8">
            <p className="eyebrow">Prochaines étapes</p>
            <ol className="mt-5 space-y-5">
              {credentials.next.map((c, i) => (
                <li key={c.name} className="flex gap-4">
                  <span className="font-mono text-[12px] text-azur-deep">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-[14px] text-night/60">{c.target}</p>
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
