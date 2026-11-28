import { motion } from "framer-motion";
import { personalInfo, trajectory } from "@/data/portfolioData";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload, IconLinkedin, IconGithub, IconNetwork, IconShield, IconCloud } from "@/components/Icons";

const fade = (d) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] },
});

const stepIcons = [IconNetwork, IconShield, IconCloud];
const stateStyle = {
  acquis: "bg-night text-white",
  "en cours": "bg-azur-deep text-white",
  objectif: "border border-azur-deep/40 text-azur-deep bg-white",
};

export default function Hero() {
  const cv = useAssetPath(personalInfo.cvPath);
  const photo = useAssetPath(personalInfo.profileImage);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      {/* Décor : grille réseau + halo azur très doux */}
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-azur/10 blur-3xl" />

      <div className="container-site relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-ok/25 bg-ok/[0.06] px-3 py-1.5 text-[13px] font-medium text-ok">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden />
            {personalInfo.availability}
          </motion.p>

          <motion.h1 {...fade(0.08)} className="mt-6 font-display text-[2.1rem] leading-[1.15] tracking-tight sm:text-5xl">
            {personalInfo.firstName}{" "}
            <span className="text-azur">{personalInfo.lastName}</span>
          </motion.h1>

          <motion.p {...fade(0.14)} className="mt-4 font-mono text-[13px] uppercase tracking-[0.14em] text-night/60">
            {personalInfo.role} · {personalInfo.school}
          </motion.p>

          <motion.p {...fade(0.2)} className="mt-8 max-w-xl text-2xl font-medium leading-snug sm:text-[1.7rem]">
            {personalInfo.headline}
          </motion.p>
          <motion.p {...fade(0.26)} className="mt-4 max-w-xl text-night/70">
            {personalInfo.pitch}
          </motion.p>

          <motion.div {...fade(0.32)} className="mt-9 flex flex-wrap gap-3">
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <IconDownload width={18} height={18} /> Télécharger mon CV
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconLinkedin width={18} height={18} /> LinkedIn
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconGithub width={18} height={18} /> GitHub
            </a>
          </motion.div>
        </div>

        <motion.figure {...fade(0.2)} className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none">
          <div className="overflow-hidden rounded-card border border-night/[0.08] bg-azur-pale shadow-lift">
            <img
              src={photo}
              alt="Portrait d'Élie AYAHOUÉ à l'ESATIC"
              width={533}
              height={800}
              className="aspect-[4/5] w-full object-cover object-top"
              decoding="async"
            />
          </div>
          <figcaption className="absolute -bottom-5 left-5 right-5 rounded-xl border border-night/10 bg-white/95 px-4 py-3 font-mono text-[12px] shadow-soft backdrop-blur">
            <span className="text-azur-deep">$</span> whoami
            <span className="mt-0.5 block text-night/70">étudiant L3 CSIA · Abidjan</span>
          </figcaption>
        </motion.figure>
      </div>

      {/* Trajectoire : l'histoire en trois étapes */}
      <div id="trajectoire" className="container-site relative pb-20 pt-6 sm:pb-24">
        <ol className="grid gap-4 md:grid-cols-3">
          {trajectory.map((t, i) => {
            const Icon = stepIcons[i];
            return (
              <motion.li key={t.step} {...fade(0.36 + i * 0.08)} className="card relative p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azur-pale text-azur-deep">
                    <Icon />
                  </span>
                  <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${stateStyle[t.state]}`}>
                    {t.state}
                  </span>
                </div>
                <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.14em] text-night/50">
                  {t.step} · {t.label}
                </p>
                <h2 className="mt-1 text-lg font-semibold">{t.title}</h2>
                <p className="mt-2 text-[15px] text-night/70">{t.text}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
