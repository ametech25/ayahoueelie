// Page « Communication ACE » : les deux campagnes dont Élie a dirigé la communication.
// Visuels : tous conçus par Élie (l'affiche du dress code de l'Apothéose, faite par un
// autre membre, n'est pas présentée). Numéros de téléphone retirés des affiches.
const img = (name) => `/images/ace/${name}.webp`;

export const ace = {
  fr: {
    pageTitle: "Communication de l'ACE",
    eyebrow: "Engagement · ACE ESATIC · 2026",
    title: "Diriger la communication de deux événements",
    intro:
      "À l'Association Chrétienne Évangélique de l'ESATIC, je n'étais pas responsable de la communication du mandat : le bureau m'a désigné pour diriger celle de deux événements spéciaux. Cette page présente les deux campagnes et les visuels que j'ai conçus.",
    back: "Retour aux engagements",
    facts: ["Avril et juin 2026", "2 événements", "6 visuels conçus par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Diriger la communication de l'Au revoir des L3 et M2, puis de la Nuit de l'Apothéose 2026.",
      "Concevoir les visuels présentés ici, du teaser à l'affiche du jour J.",
      "En parallèle : vice-responsable du comité Intercession et membre de la communication de l'association (2025-2026).",
    ],
    stepLabel: "Étape",
    zoom: "Agrandir le visuel",
    events: [
      {
        id: "au-revoir",
        name: "Au revoir des L3 et M2 2026",
        meta: ["Vendredi 24 avril 2026", "18 h 45 à 21 h", "ENTD"],
        text: "Soirée organisée par l'ACE pour ses membres qui terminent leur licence (L3) ou leur master (M2) : chant d'ensemble, lectures, témoignages, boîte à messages et slam.",
        identity: "Identité : bleu nuit, violet et or, titres en lettres manuscrites.",
        steps: [
          { tag: "Teaser", title: "« Coming soon »", text: "Le premier visuel annonce qu'un événement arrive, sans en donner le détail. Il pose déjà l'identité de la soirée.", src: img("aurevoir-teaser") },
          { tag: "Annonce", title: "L'affiche de la soirée", text: "La date, l'horaire, le lieu et le programme, avec des photos des membres de l'association.", src: img("aurevoir-annonce") },
          { tag: "Compte à rebours", title: "« Honneur à nos parrains »", text: "À deux jours de l'événement, un visuel qui met à l'honneur les parrains de l'association.", src: img("aurevoir-parrains") },
        ],
      },
      {
        id: "apotheose",
        name: "La Nuit de l'Apothéose 2026",
        meta: ["Vendredi 12 juin 2026", "21 h à 5 h", "Espace Royal KS, Riviera Palmeraie"],
        text: "Le plus grand événement de l'association, sur le thème « SHIFT », avec un dress code vert sapin, or et noir. La campagne annonçait aussi une collecte de dons pour les orphelins du foyer Akwaba d'Abobo, la veille.",
        identity: "Identité : vert sapin et or, comme le dress code, autour du logotype de la soirée.",
        steps: [
          { tag: "Teaser", title: "« Bientôt »", text: "Le logotype de la soirée, seul, en or sur fond vert : l'identité est installée avant l'annonce.", src: img("apotheose-teaser") },
          { tag: "Annonce", title: "L'affiche officielle « SHIFT »", text: "Le thème, la date, le lieu, l'horaire et le dress code réunis sur une seule affiche.", src: img("apotheose-affiche") },
          { tag: "Jour J", title: "« Aujourd'hui »", text: "Le jour même, un rappel qui relie les éditions 2024 et 2025, en photos, à celle de 2026.", src: img("apotheose-jour-j") },
        ],
      },
    ],
    credits:
      "Les autres visuels des deux campagnes, dont l'affiche du dress code de l'Apothéose, ont été réalisés par d'autres membres de l'équipe. Les numéros de téléphone des organisateurs ont été retirés des affiches pour cette page.",
  },
  en: {
    pageTitle: "ACE communications",
    eyebrow: "Involvement · ACE ESATIC · 2026",
    title: "Leading the communications for two events",
    intro:
      "At ESATIC's Evangelical Christian Association, I was not the communications lead for the term: the board appointed me to lead the communications for two special events. This page presents both campaigns and the visuals I designed.",
    back: "Back to involvement",
    facts: ["April and June 2026", "2 events", "6 visuals I designed"],
    roleTitle: "My role",
    role: [
      "Leading the communications for the farewell for graduating L3 and M2 students, then for the Nuit de l'Apothéose 2026.",
      "Designing the visuals shown here, from the teaser to the poster for the day itself.",
      "Alongside this: deputy head of the Intercession committee and member of the association's communications team (2025-2026).",
    ],
    stepLabel: "Step",
    zoom: "Enlarge the visual",
    events: [
      {
        id: "au-revoir",
        name: "Farewell for L3 and M2 students 2026",
        meta: ["Friday 24 April 2026", "6:45 pm to 9 pm", "ENTD"],
        text: "An evening organised by ACE for members finishing their bachelor's (L3) or master's (M2): group singing, readings, testimonies, a message box and slam poetry.",
        identity: "Identity: midnight blue, purple and gold, with handwritten-style titles.",
        steps: [
          { tag: "Teaser", title: "“Coming soon”", text: "The first visual announces that an event is coming without giving the details. It already sets the evening's identity.", src: img("aurevoir-teaser") },
          { tag: "Announcement", title: "The evening's poster", text: "Date, time, venue and programme, with photos of the association's members.", src: img("aurevoir-annonce") },
          { tag: "Countdown", title: "“Honouring our sponsors”", text: "Two days before the event, a visual honouring the association's sponsors.", src: img("aurevoir-parrains") },
        ],
      },
      {
        id: "apotheose",
        name: "La Nuit de l'Apothéose 2026",
        meta: ["Friday 12 June 2026", "9 pm to 5 am", "Espace Royal KS, Riviera Palmeraie"],
        text: "The association's biggest event, themed “SHIFT”, with a fir green, gold and black dress code. The campaign also announced a donation drive for the children of the Akwaba home in Abobo, the day before.",
        identity: "Identity: fir green and gold, matching the dress code, built around the event's logotype.",
        steps: [
          { tag: "Teaser", title: "“Bientôt” (Soon)", text: "The event's logotype on its own, gold on green: the identity is in place before the announcement.", src: img("apotheose-teaser") },
          { tag: "Announcement", title: "The official “SHIFT” poster", text: "Theme, date, venue, time and dress code on a single poster.", src: img("apotheose-affiche") },
          { tag: "On the day", title: "“Aujourd'hui” (Today)", text: "On the day itself, a reminder linking the 2024 and 2025 editions, in photos, to the 2026 one.", src: img("apotheose-jour-j") },
        ],
      },
    ],
    credits:
      "The other visuals of both campaigns, including the Apothéose dress code poster, were made by other team members. The organisers' phone numbers have been removed from the posters for this page.",
  },
};
