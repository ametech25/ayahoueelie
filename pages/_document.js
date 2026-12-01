import { Html, Head, Main, NextScript } from "next/document";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Applique le thème avant l'affichage pour éviter un flash clair → sombre
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark')}}catch(e){}var seen=false;try{seen=!!sessionStorage.getItem('intro-seen')}catch(e){}if(seen||window.matchMedia('(prefers-reduced-motion: reduce)').matches||location.pathname.indexOf('journal')>-1){d.dataset.intro='skip'}})();`;

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href={`${BASE}/images/favicon-32.png`} type="image/png" sizes="32x32" />
        <link rel="icon" href={`${BASE}/images/icon-192.png`} type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href={`${BASE}/images/apple-touch-icon.png`} sizes="180x180" />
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
