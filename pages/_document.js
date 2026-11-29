import { Html, Head, Main, NextScript } from "next/document";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Applique le thème avant l'affichage pour éviter un flash clair → sombre
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark')}}catch(e){}var seen=false;try{seen=!!sessionStorage.getItem('intro-seen')}catch(e){}if(seen||window.matchMedia('(prefers-reduced-motion: reduce)').matches||location.pathname.indexOf('journal')>-1){d.dataset.intro='skip'}})();`;

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href={`${BASE}/images/favicon-ea.svg`} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={`${BASE}/images/favicon-ea.svg`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;600;700&family=Michroma&family=Outfit:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <style>{`.intro-overlay{display:none!important}`}</style>
        </noscript>
        <meta name="author" content="AYAHOUÉ Mawuflimi Élie" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
