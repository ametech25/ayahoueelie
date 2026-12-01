import { Html, Head, Main, NextScript } from "next/document";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Thème clair par défaut ; le thème sombre seulement si le visiteur l'a choisi (bouton du menu)
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'){d.classList.add('dark')}}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href={`${BASE}/images/favicon-32.png`} type="image/png" sizes="32x32" />
        <link rel="icon" href={`${BASE}/images/icon-192.png`} type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href={`${BASE}/images/apple-touch-icon.png`} sizes="180x180" />
        <meta name="author" content="AYAHOUÉ Mawuflimi Élie" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
