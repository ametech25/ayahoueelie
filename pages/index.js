import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Parcours from "@/components/Parcours";
import Initiatives from "@/components/Initiatives";
import Contact from "@/components/Contact";

const TITLE = "Élie AYAHOUÉ — Étudiant en Cybersécurité & IA (ESATIC)";
const DESC =
  "Portfolio d'Élie AYAHOUÉ, étudiant en Licence 3 Cybersécurité et IA à l'ESATIC (Abidjan) : sécurité applicative, réseaux, et cap sur la sécurité Cloud. Ouvert aux stages.";

export default function Home() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://ametech25.github.io/ayahoueelie/" />
        <meta property="og:image" content="https://ametech25.github.io/ayahoueelie/images/profil.jpg" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Credentials />
        <Skills />
        <Parcours />
        <Initiatives />
      </main>
      <Contact />
    </>
  );
}
