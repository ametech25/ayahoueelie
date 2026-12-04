import { SITE_URL } from "@/lib/share";

// Données structurées (schema.org) lues par Google : qui est la personne derrière le site,
// sous quelles graphies on la cherche (avec et sans accents), et ses profils officiels.
// Uniquement des faits déjà présents sur le site.
export function personJsonLd(shared) {
  const id = `${SITE_URL}#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id,
        name: "Mawuflimi Élie AYAHOUÉ",
        givenName: "Mawuflimi Élie",
        familyName: "AYAHOUÉ",
        alternateName: ["Élie Ayahoué", "Elie Ayahoue", "Ayahoue Elie", "Mawuflimi Elie Ayahoue", "Ayahoue"],
        url: SITE_URL,
        image: `${SITE_URL}${shared.profileImage.replace(/^\//, "")}`,
        jobTitle: "Étudiant en Licence 3 Cybersécurité et Intelligence Artificielle",
        affiliation: { "@type": "CollegeOrUniversity", name: "École Supérieure Africaine des TIC (ESATIC)" },
        address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
        knowsAbout: ["Cybersécurité", "Sécurité Cloud", "Réseaux informatiques", "Intelligence artificielle"],
        sameAs: [shared.linkedin, shared.github],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: "Élie Ayahoué",
        alternateName: ["AYAHOUÉ Mawuflimi Élie", "Ayahoue"],
        inLanguage: ["fr", "en"],
        publisher: { "@id": id },
      },
    ],
  };
}
