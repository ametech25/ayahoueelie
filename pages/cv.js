import Head from "next/head";
import Link from "next/link";
import { personalInfo } from "@/data/portfolioData";
import { useAssetPath } from "@/hooks/useAssetPath";
import { IconDownload } from "@/components/Icons";

export default function CV() {
  const pdf = useAssetPath(personalInfo.cvPath);
  return (
    <>
      <Head>
        <title>CV — Élie AYAHOUÉ</title>
        <meta name="description" content="CV d'Élie AYAHOUÉ, étudiant en Licence 3 Cybersécurité et IA à l'ESATIC (Abidjan)." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-night/[0.08] bg-white/95 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link href="/" className="link text-[15px] no-underline">← Portfolio</Link>
          <span className="hidden font-display text-[12px] uppercase tracking-[0.14em] sm:block">Curriculum vitæ</span>
          <a href={pdf} download className="btn-primary !py-2">
            <IconDownload width={18} height={18} /> Télécharger
          </a>
        </div>
      </header>
      <main className="bg-azur-pale/40 pt-16">
        <iframe src={`${pdf}#view=FitH`} title="CV d'Élie AYAHOUÉ" className="block h-[calc(100vh-4rem)] w-full border-0" />
      </main>
    </>
  );
}
