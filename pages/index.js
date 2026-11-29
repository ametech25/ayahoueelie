import Head from "next/head";
import { useAssetPath } from "@/hooks/useAssetPath";
import { usePrefs } from "@/lib/prefs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Initiatives from "@/components/Initiatives";
import FieldNotes from "@/components/FieldNotes";
import Intro from "@/components/Intro";
import Manifesto from "@/components/Manifesto";
import Contact from "@/components/Contact";

const URL = "https://ametech25.github.io/ayahoueelie/";

export default function Home() {
  const { t, shared } = usePrefs();
  const portrait = useAssetPath(shared.profileImage);
  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={`${URL}images/profil-exec.jpg`} />
        <link rel="preload" as="image" href={portrait} fetchpriority="high" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <Intro />
      <Navbar />
      <main id="main">
        <Hero />
        <Manifesto />
        <About />
        <Journey />
        <Achievements />
        <Projects />
        <FieldNotes />
        <Credentials />
        <Skills />
        <Initiatives />
      </main>
      <Contact />
    </>
  );
}
