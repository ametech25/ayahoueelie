import Reveal, { KineticTitle } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import Logo from "@/components/Logo";
import SkillOrbit from "@/components/SkillOrbit";
import { IconMail, IconLinkedin, IconGithub, IconChat, IconDownload } from "@/components/Icons";

export default function Contact() {
  const { t, shared } = usePrefs();
  const c = t.contact;
  const cv = useAssetPath(shared.cvPath);
  const channels = [
    { label: "Email", value: shared.email, href: `mailto:${shared.email}`, Icon: IconMail },
    { label: "LinkedIn", value: "in/ayahoueelie", href: shared.linkedin, Icon: IconLinkedin },
    { label: "GitHub", value: "ametech25", href: shared.github, Icon: IconGithub },
    { label: "WhatsApp", value: c.whatsappValue, href: `https://wa.me/${shared.whatsapp}`, Icon: IconChat },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-night text-white dark:bg-[#040D1D]">
      <div aria-hidden className="pointer-events-none absolute inset-x-[-30%] bottom-0 h-[55%] opacity-60">
        <div className="grid-floor absolute inset-0" />
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[38%] h-[300px] w-[900px] -translate-x-1/2 rounded-full bg-azur/10 blur-3xl" />
      <div className="container-site relative py-20 sm:py-28">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_440px] xl:items-center xl:gap-12">
        <div>
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-azur-light">
            <span className="text-white/55">[{c.index}]</span>
            <span className="text-white/55">//</span>
            {c.eyebrow}
            <span aria-hidden className="inline-block h-3 w-1.5 animate-blink bg-azur-light" />
          </p>
          <KineticTitle text={c.title} className="mt-4 font-display text-[1.6rem] font-semibold leading-tight sm:text-[2.1rem]" markClass="bg-azur/35" />
          <p className="mt-4 text-white/70">{c.intro}</p>
        </Reveal>

        <div className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {channels.map(({ label, value, href, Icon }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="spot tilt group flex h-full items-center gap-4 rounded-card border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-azur-light/60 hover:bg-white/[0.06]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-azur-light/10 text-azur-light">
                  <Icon />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] text-white/55">{label}</span>
                  <span className="block truncate font-medium group-hover:text-azur-light">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <a href={cv} target="_blank" rel="noopener noreferrer" className="btn bg-white text-night hover:bg-azur-light">
            <IconDownload width={18} height={18} /> {c.downloadCv}
          </a>
        </div>
        </div>
        {/* Logos des compétences en orbite : colonne de droite sur grand écran, sous le bouton CV ailleurs */}
        <SkillOrbit className="hidden w-[440px] xl:block" />
        </div>

        <SkillOrbit small className="mx-auto mt-10 w-[300px] sm:w-[420px] xl:hidden" />

        <div className="mt-14 flex flex-col gap-6 border-t lg:mt-20 border-white/10 pt-8 text-[14px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {shared.fullName} · Abidjan, Côte d'Ivoire
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={shared.ameTechChannel} target="_blank" rel="noopener noreferrer" aria-label="AMÉ TECH">
              <Logo src={shared.logos.ametech} alt="Logo AMÉ TECH" className="h-7" />
            </a>
            {shared.ameTechLinks.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-azur-light">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
