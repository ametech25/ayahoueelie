import { motion } from "framer-motion";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload, IconLinkedin, IconGithub } from "@/components/Icons";
import NetworkCanvas from "@/components/NetworkCanvas";
import Scramble from "@/components/Scramble";

const fade = (d) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const { t, shared } = usePrefs();
  const h = t.hero;
  const cv = useAssetPath(shared.cvPath);
  const photo = useAssetPath(shared.profileImage);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" />
      <NetworkCanvas className="opacity-70 [mask-image:linear-gradient(to_right,transparent_5%,black_55%)] max-lg:opacity-40" />

      <div className="container-site relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-ok/25 bg-ok/[0.07] px-3 py-1.5 text-[13px] font-medium text-ok">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden />
            {h.availability}
          </motion.p>

          <motion.h1 {...fade(0.08)} className="mt-6 font-display text-[2.5rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            {shared.firstName}
            <br />
            <Scramble text={shared.lastName} trigger="load" duration={1300} className="text-accent" />
          </motion.h1>

          <motion.p {...fade(0.14)} className="mt-5 font-mono text-[13px] uppercase tracking-[0.14em] text-ink/60">
            <span className="text-link">&gt;_</span> {h.role} · {h.school}
          </motion.p>

          <motion.p {...fade(0.2)} className="mt-7 max-w-xl text-[1.35rem] font-medium leading-snug sm:text-[1.55rem]">
            {h.headline}
          </motion.p>
          <motion.p {...fade(0.26)} className="mt-4 max-w-xl text-ink/70">
            {h.pitch}
          </motion.p>

          <motion.div {...fade(0.32)} className="mt-9 flex flex-wrap gap-3">
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <IconDownload width={18} height={18} /> {t.ui.downloadCv}
            </a>
            <a href={shared.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconLinkedin width={18} height={18} /> LinkedIn
            </a>
            <a href={shared.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconGithub width={18} height={18} /> GitHub
            </a>
          </motion.div>
        </div>

        <motion.figure {...fade(0.2)} className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none">
          <div className="overflow-hidden rounded-card border border-ink/[0.08] bg-soft shadow-lift">
            <img src={photo} alt={h.photoAlt} width={533} height={800} className="aspect-[4/5] w-full object-cover object-top" decoding="async" />
          </div>
          <figcaption className="absolute -bottom-5 left-5 right-5 rounded-xl border border-ink/10 bg-card/95 px-4 py-3 font-mono text-[12px] shadow-soft backdrop-blur">
            <span className="text-link">$</span> whoami
            <span className="mt-0.5 block text-ink/70">{h.whoami}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
