import Head from "next/head";
import { useAssetPath } from "@/hooks/useAssetPath";
import { usePrefs } from "@/lib/prefs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Journey, { Outside } from "@/components/Journey";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Initiatives from "@/components/Initiatives";
import FieldNotes from "@/components/FieldNotes";
import Contact from "@/components/Contact";
import { shareTags } from "@/lib/share";
import { personJsonLd } from "@/lib/seo";

export default function Home() {
  const { t, shared, lang } = usePrefs();
  const portrait = useAssetPath(shared.heroImage);
  return (
    <>
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="profile" />
        {shareTags({ title: t.meta.title, description: t.meta.description, alt: t.meta.shareAlt, locale: lang === "en" ? "en_US" : "fr_FR" })}
        <link rel="preload" as="image" href={portrait} fetchpriority="high" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(shared)) }} />
      </Head>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Credentials />
        <Skills />
        <Journey />
        <Outside />
        <FieldNotes />
        <Initiatives />
      </main>
      <Contact />
    </>
  );
}
