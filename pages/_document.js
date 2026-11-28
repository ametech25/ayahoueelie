import { Html, Head, Main, NextScript } from "next/document";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <link rel="icon" href={`${BASE}/images/favicon-ea.svg`} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={`${BASE}/images/favicon-ea.svg`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Michroma&family=Outfit:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#FFFFFF" />
        <meta name="author" content="Mawuflimi Élie AYAHOUÉ" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
