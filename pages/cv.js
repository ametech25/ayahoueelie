import Head from "next/head";
import Link from "next/link";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload } from "@/components/Icons";
import { Toggles } from "@/components/Navbar";

export default function CV() {
  const { t, shared } = usePrefs();
  const pdf = useAssetPath(shared.cvPath);
  return (
    <>
      <Head>
        <title>{`${t.cvPage.title} | AYAHOUÉ Mawuflimi Élie`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-ink/[0.08] bg-surface/95 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-3">
          <Link href="/" className="link text-[15px] no-underline">{t.cvPage.portfolio}</Link>
          <span className="hidden font-display text-[12px] font-semibold uppercase tracking-[0.12em] md:block">{t.cvPage.title}</span>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex"><Toggles /></div>
            <a href={pdf} download className="btn-primary !py-2">
              <IconDownload width={18} height={18} /> {t.cvPage.download}
            </a>
          </div>
        </div>
      </header>
      <main className="bg-soft pt-16">
        <iframe src={`${pdf}#view=FitH`} title="CV d'AYAHOUÉ Mawuflimi Élie" className="block h-[calc(100vh-4rem)] w-full border-0" />
      </main>
    </>
  );
}
