// Aperçu de lien (WhatsApp, LinkedIn, Facebook, X) : image 1200 × 630 et balises communes
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ametech25.github.io/ayahoueelie/";
export const SHARE_IMAGE = `${SITE_URL}images/og-portfolio.jpg`;

export function shareTags({ title, description, url = SITE_URL, alt, locale = "fr_FR" }) {
  return [
    <link key="canonical" rel="canonical" href={url} />,
    <meta key="og:site_name" property="og:site_name" content="AYAHOUÉ Mawuflimi Élie" />,
    <meta key="og:locale" property="og:locale" content={locale} />,
    <meta key="og:title" property="og:title" content={title} />,
    <meta key="og:description" property="og:description" content={description} />,
    <meta key="og:url" property="og:url" content={url} />,
    <meta key="og:image" property="og:image" content={SHARE_IMAGE} />,
    <meta key="og:image:secure_url" property="og:image:secure_url" content={SHARE_IMAGE} />,
    <meta key="og:image:type" property="og:image:type" content="image/jpeg" />,
    <meta key="og:image:width" property="og:image:width" content="1200" />,
    <meta key="og:image:height" property="og:image:height" content="630" />,
    <meta key="og:image:alt" property="og:image:alt" content={alt} />,
    <meta key="twitter:card" name="twitter:card" content="summary_large_image" />,
    <meta key="twitter:title" name="twitter:title" content={title} />,
    <meta key="twitter:description" name="twitter:description" content={description} />,
    <meta key="twitter:image" name="twitter:image" content={SHARE_IMAGE} />,
  ];
}
