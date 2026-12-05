import Reveal from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import Logo from "@/components/Logo";
import SocialIcon, { socialKey } from "@/components/SocialIcon";
import { IconMail, IconLinkedin, IconGithub, IconChat, IconDownload } from "@/components/Icons";

// Contact et pied de page, sur fond bleu nuit
export default function Contact() {
  const { t, shared } = usePrefs();
  const c = t.contact;
  const cv = useAssetPath(shared.cvPath);
  const cvOther = useAssetPath(shared.cvPathOther);
  const channels = [
    { label: "Email", value: shared.email, href: `mailto:${shared.email}`, Icon: IconMail },
    { label: "LinkedIn", value: "in/ayahoueelie", href: shared.linkedin, Icon: IconLinkedin },
    { label: "GitHub", value: "ametech25", href: shared.github, Icon: IconGithub },
    { label: "WhatsApp", value: c.whatsappValue, href: `https://wa.me/${shared.whatsapp}`, Icon: IconChat },
  ];

  return (
    <footer id="contact" className="bg-night text-white dark:bg-[#050E1F]">
      <div className="container-site py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <p className="mb-3 text-[14px] font-semibold text-azur-light">{c.eyebrow}</p>
            <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[2.25rem]">{c.title}</h2>
            <p className="mt-4 text-[18px] text-white/70">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={cv} target="_blank" rel="noopener noreferrer" className="btn border border-white bg-white text-night hover:border-azur-pale hover:bg-azur-pale">
                <IconDownload width={18} height={18} /> {c.downloadCv}
              </a>
              <a href={cvOther} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:border-white hover:bg-white/10">
                <IconDownload width={18} height={18} /> {c.downloadCvOther}
              </a>
            </div>
          </Reveal>

          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ label, value, href, Icon }, i) => (
              <Reveal as="li" key={label} delay={i * 0.05}>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-card border border-white/15 p-5 transition-colors hover:border-white/40 hover:bg-white/[0.04]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 text-white">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] text-white/60">{label}</span>
                    <span className="block truncate font-medium group-hover:underline group-hover:underline-offset-4">{value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 text-[14px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            {/* Forme sans accent ajoutée : Google ne rapproche pas toujours « ayahoue » de « AYAHOUÉ » */}
            © {new Date().getFullYear()} {shared.fullName} (Elie Ayahoue) · Abidjan, Côte d'Ivoire
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {/* Mes profils professionnels */}
            <div className="flex items-center gap-2">
              <span className="mr-1 text-[13px] text-white/60">{c.profilesLabel}</span>
              <a href={shared.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5">
                <SocialIcon name="linkedin" />
              </a>
              <a href={shared.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5">
                <SocialIcon name="github" />
              </a>
              <a href={shared.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5">
                <SocialIcon name="facebook" />
              </a>
              {shared.ameTechLinks
                .filter((l) => l.label === "X")
                .map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label="X" title="X" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5">
                    <SocialIcon name="x" />
                  </a>
                ))}
            </div>
            {/* Mon média : AMÉ TECH (chaîne WhatsApp, Facebook, Instagram) */}
            <div className="flex items-center gap-2">
              <span className="mr-1 text-[13px] text-white/60">{c.mediaLabel}</span>
              <a href={shared.ameTechChannel} target="_blank" rel="noopener noreferrer" aria-label="AMÉ TECH · WhatsApp" title="AMÉ TECH · WhatsApp" className="transition-transform duration-300 ease-out hover:-translate-y-0.5">
                <Logo src={shared.logos.ametech} alt="Logo AMÉ TECH" className="h-7" />
              </a>
              {shared.ameTechLinks
                .filter((l) => ["WhatsApp", "Facebook", "Instagram"].includes(l.label))
                .map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`AMÉ TECH · ${l.label}`} title={`AMÉ TECH · ${l.label}`} className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5">
                    <SocialIcon name={socialKey(l.label)} />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
