import { Html, Head, Main, NextScript } from "next/document";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_ANALYTICS_TOKEN || "";

// Thème clair par défaut ; le thème sombre seulement si le visiteur l'a choisi (bouton du menu)
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'){d.classList.add('dark')}}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Icône : portrait en costume dans un médaillon Azur. ?v=2 force les navigateurs à oublier l'ancienne.
            Google n'affiche une icône dans ses résultats que si sa taille est un multiple de 48 px (48, 192). */}
        <link rel="icon" href={`${BASE}/favicon.ico?v=2`} sizes="48x48" />
        <link rel="icon" href={`${BASE}/images/favicon-32.png?v=2`} type="image/png" sizes="32x32" />
        <link rel="icon" href={`${BASE}/images/icon-48.png?v=2`} type="image/png" sizes="48x48" />
        <link rel="icon" href={`${BASE}/images/icon-192.png?v=2`} type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href={`${BASE}/images/apple-touch-icon.png?v=2`} sizes="180x180" />
        <meta name="author" content="AYAHOUÉ Mawuflimi Élie" />
      </Head>
      <body>
        <Main />
        <NextScript />
        {ANALYTICS_TOKEN && (
          // Cloudflare Web Analytics : compte les visites sans cookies ; spa suit aussi les changements de page internes
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: ANALYTICS_TOKEN, spa: true })}
          />
        )}
      </body>
    </Html>
  );
}
