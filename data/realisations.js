// Pages « Réalisations » : une page par association où Élie a fait du graphisme ou dirigé
// la communication. Adresse : /realisations/<clé>/. Visuels dans /images/realisations/<clé>/,
// présentés tels qu'Élie les a envoyés (aucune retouche).
// Pour ajouter une association : une entrée ici (fr + en), ses visuels, et `page: "<clé>"`
// sur sa carte dans data/content.js.
const img = (slug, name) => `/images/realisations/${slug}/${name}.webp`;

// ACE : seuls les visuels conçus par Élie (l'affiche du dress code, faite par un autre
// membre de l'équipe, n'est pas présentée).
const ace = (name) => img("ace", name);
// Paradigm Initiative : campagnes des deux éditions de l'atelier DRIBLE.
const pi = (name) => img("paradigm", name);
// CCD : communication du club en 2026-2027.
const cc = (name) => img("ccd", name);
// A2E : communication de l'association (ex-C2E), année de graphiste 2025-2026.
const ae = (name) => img("a2e", name);
// IT13 : logo de la promotion (Illustrator) et visuels du bureau.
const it = (name) => img("it13", name);
// AME SHOP
const sh = (name) => img("ameshop", name);

export const realisations = {
  ace: {
  name: "ACE",
  logo: "ace",
  tools: [{ icon: "photoshop", fr: "Adobe Photoshop", en: "Adobe Photoshop" }, { icon: "illustrator", fr: "Adobe Illustrator", en: "Adobe Illustrator" }],
  fr: {
    pageTitle: "Communication de l'ACE",
    eyebrow: "Engagement · ACE ESATIC · 2026",
    title: "Diriger la communication de deux événements",
    intro:
      "À l'Association Chrétienne Évangélique de l'ESATIC, je n'étais pas responsable de la communication du mandat : le bureau m'a désigné pour diriger celle de deux événements spéciaux. Cette page présente les deux campagnes et les visuels que j'ai conçus.",
    back: "Retour aux engagements",
    facts: ["Avril et juin 2026", "2 événements", "12 visuels conçus par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Diriger la communication de l'Au revoir des L3 et M2, puis de la Nuit de l'Apothéose 2026.",
      "Concevoir les visuels présentés ici, du teaser à l'affiche du jour J.",
      "En parallèle : vice-responsable du comité Intercession et membre de la communication de l'association (2025-2026).",
    ],
    stepLabel: "Étape",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "au-revoir",
        name: "Au revoir des L3 et M2 2026",
        meta: ["Vendredi 24 avril 2026", "18 h 45 à 21 h", "ENTD"],
        text: "Soirée organisée par l'ACE pour ses membres qui terminent leur licence (L3) ou leur master (M2) : chant d'ensemble, lectures, témoignages, boîte à messages et slam.",
        identity: "Identité : bleu nuit, violet et or, titres en lettres manuscrites.",
        steps: [
          { tag: "Teaser", title: "« Coming soon »", text: "Le premier visuel annonce qu'un événement arrive, sans en donner le détail. Il pose déjà l'identité de la soirée.", src: ace("aurevoir-teaser") },
          { tag: "Annonce", title: "L'affiche de la soirée", text: "La date, l'horaire, le lieu et le programme, avec des photos des membres de l'association.", src: ace("aurevoir-annonce") },
          { tag: "Compte à rebours", title: "« Honneur à nos parrains »", text: "À deux jours de l'événement, un visuel qui met à l'honneur les parrains de l'association.", src: ace("aurevoir-parrains") },
        ],
      },
      {
        id: "apotheose",
        name: "La Nuit de l'Apothéose 2026",
        meta: ["Vendredi 12 juin 2026", "21 h à 5 h", "Espace Royal KS, Riviera Palmeraie"],
        text: "Le plus grand événement de l'association, sur le thème « SHIFT », avec un dress code vert sapin, or et noir. La campagne annonçait aussi une collecte de dons pour les orphelins du foyer Akwaba d'Abobo, la veille.",
        identity: "Identité : vert sapin et or, comme le dress code, autour du logotype de la soirée.",
        steps: [
          { tag: "Teaser", title: "« Bientôt »", text: "Le logotype de la soirée, seul, en or sur fond vert : l'identité est installée avant l'annonce.", src: ace("apotheose-teaser") },
          { tag: "Annonce", title: "L'affiche officielle « SHIFT »", text: "Le thème, la date, le lieu, l'horaire et le dress code réunis sur une seule affiche.", src: ace("apotheose-affiche") },
          { tag: "Artiste invité", title: "« Artiste invité : STARK2 »", text: "L'annonce de l'artiste de la soirée, avec la date, l'heure et le lieu.", src: ace("apotheose-artiste") },
          { tag: "J-7", title: "« Dans 07 jours »", text: "Une semaine avant, le compte à rebours commence, avec un rappel aux membres : « As-tu soldé ta cota ? »", src: ace("apotheose-j7") },
          { tag: "J-5", title: "« Encore 05 jours »", text: "Le compte à rebours continue : « Ça vient hein !!! »", src: ace("apotheose-j5") },
          { tag: "J-2", title: "« Moins 02 jours »", text: "À deux jours de la soirée : « Ce qui arrive là ! »", src: ace("apotheose-j2") },
          { tag: "Solidarité", title: "« Dons aux orphelins »", text: "Le visuel de la collecte de dons organisée la veille, le jeudi 11 juin 2026, au foyer Akwaba d'Abobo : argent, vivres et vêtements.", src: ace("apotheose-dons") },
          { tag: "Jour J", title: "« Aujourd'hui »", text: "Le jour même, un rappel qui relie les éditions 2024 et 2025, en photos, à celle de 2026.", src: ace("apotheose-jour-j") },
          { tag: "Après la soirée", title: "« Merci pour votre soutien et votre présence »", text: "Le remerciement après l'événement, avec des photos de la nuit et un renvoi vers la chaîne pour en voir plus.", src: ace("apotheose-merci") },
        ],
      },
    ],
    credits:
      "Les autres visuels des deux campagnes, dont l'affiche du dress code de l'Apothéose, ont été réalisés par d'autres membres de l'équipe.",
  },
  en: {
    pageTitle: "ACE communications",
    eyebrow: "Involvement · ACE ESATIC · 2026",
    title: "Leading the communications for two events",
    intro:
      "At ESATIC's Evangelical Christian Association, I was not the communications lead for the term: the board appointed me to lead the communications for two special events. This page presents both campaigns and the visuals I designed.",
    back: "Back to involvement",
    facts: ["April and June 2026", "2 events", "12 visuals I designed"],
    roleTitle: "My role",
    role: [
      "Leading the communications for the farewell for graduating L3 and M2 students, then for the Nuit de l'Apothéose 2026.",
      "Designing the visuals shown here, from the teaser to the poster for the day itself.",
      "Alongside this: deputy head of the Intercession committee and member of the association's communications team (2025-2026).",
    ],
    stepLabel: "Step",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "au-revoir",
        name: "Farewell for L3 and M2 students 2026",
        meta: ["Friday 24 April 2026", "6:45 pm to 9 pm", "ENTD"],
        text: "An evening organised by ACE for members finishing their bachelor's (L3) or master's (M2): group singing, readings, testimonies, a message box and slam poetry.",
        identity: "Identity: midnight blue, purple and gold, with handwritten-style titles.",
        steps: [
          { tag: "Teaser", title: "“Coming soon”", text: "The first visual announces that an event is coming without giving the details. It already sets the evening's identity.", src: ace("aurevoir-teaser") },
          { tag: "Announcement", title: "The evening's poster", text: "Date, time, venue and programme, with photos of the association's members.", src: ace("aurevoir-annonce") },
          { tag: "Countdown", title: "“Honouring our sponsors”", text: "Two days before the event, a visual honouring the association's sponsors.", src: ace("aurevoir-parrains") },
        ],
      },
      {
        id: "apotheose",
        name: "La Nuit de l'Apothéose 2026",
        meta: ["Friday 12 June 2026", "9 pm to 5 am", "Espace Royal KS, Riviera Palmeraie"],
        text: "The association's biggest event, themed “SHIFT”, with a fir green, gold and black dress code. The campaign also announced a donation drive for the children of the Akwaba home in Abobo, the day before.",
        identity: "Identity: fir green and gold, matching the dress code, built around the event's logotype.",
        steps: [
          { tag: "Teaser", title: "“Bientôt” (Soon)", text: "The event's logotype on its own, gold on green: the identity is in place before the announcement.", src: ace("apotheose-teaser") },
          { tag: "Announcement", title: "The official “SHIFT” poster", text: "Theme, date, venue, time and dress code on a single poster.", src: ace("apotheose-affiche") },
          { tag: "Guest artist", title: "“Artiste invité: STARK2” (Guest artist)", text: "The announcement of the evening's artist, with the date, time and venue.", src: ace("apotheose-artiste") },
          { tag: "D-7", title: "“Dans 07 jours” (In 7 days)", text: "One week before, the countdown starts, with a reminder to members to pay their contribution.", src: ace("apotheose-j7") },
          { tag: "D-5", title: "“Encore 05 jours” (5 more days)", text: "The countdown goes on: “Ça vient hein!!!” (It's coming!)", src: ace("apotheose-j5") },
          { tag: "D-2", title: "“Moins 02 jours” (2 days to go)", text: "Two days before the evening: “Ce qui arrive là!” (Here it comes!)", src: ace("apotheose-j2") },
          { tag: "Solidarity", title: "“Dons aux orphelins” (Donations for orphans)", text: "The visual for the donation drive held the day before, Thursday 11 June 2026, at the Akwaba home in Abobo: money, food and clothes.", src: ace("apotheose-dons") },
          { tag: "On the day", title: "“Aujourd'hui” (Today)", text: "On the day itself, a reminder linking the 2024 and 2025 editions, in photos, to the 2026 one.", src: ace("apotheose-jour-j") },
          { tag: "After the evening", title: "“Merci pour votre soutien et votre présence” (Thank you)", text: "The thank-you after the event, with photos from the night and a link to the channel for more.", src: ace("apotheose-merci") },
        ],
      },
    ],
    credits:
      "The other visuals of both campaigns, including the Apothéose dress code poster, were made by other team members.",
  },
},
  paradigm: {
  name: "Paradigm Initiative",
  logo: "paradigm",
  tools: [{ icon: "photoshop", fr: "Adobe Photoshop", en: "Adobe Photoshop" }, { icon: "illustrator", fr: "Adobe Illustrator", en: "Adobe Illustrator" }],
  fr: {
    pageTitle: "Communication de Paradigm Initiative",
    eyebrow: "Engagement · Paradigm Initiative Côte d'Ivoire · 2026",
    title: "Communiquer sur les droits numériques",
    intro:
      "Depuis juin 2026, je suis responsable de la communication de l'ambassade de Paradigm Initiative en Côte d'Ivoire, dirigée par l'Ambassadeur Mohamed Ballo. Cette page présente les visuels que j'ai conçus pour deux des campagnes que j'ai dirigées : les deux éditions de l'atelier DRIBLE Côte d'Ivoire Youth.",
    back: "Retour aux engagements",
    facts: ["Depuis juin 2026", "5 campagnes dirigées", "8 visuels conçus par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Coordonner la communication des activités de l'ambassade sur les droits numériques.",
      "Diriger 5 campagnes de communication, à commencer par celle de l'atelier DRIBLE du 27 juin 2026.",
    ],
    stepLabel: "Étape",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "edition-1",
        name: "Atelier DRIBLE · Édition 1",
        meta: ["Samedi 27 juin 2026", "14 h à 16 h 30", "Université Félix-Houphouët-Boigny, Cocody"],
        text: "Un atelier de sensibilisation des jeunes aux droits numériques, à la sécurité en ligne et à l'inclusion numérique, organisé par Paradigm Initiative à travers DRIBLE Côte d'Ivoire Youth. Quatre axes : aperçu des droits numériques, confidentialité et protection des données, sécurité en ligne, inclusion numérique. 60 places.",
        identity: "Identité : vert et orange de DRIBLE, logos de Paradigm Initiative et des partenaires sur chaque visuel.",
        ratio: "aspect-[7/6]",
        steps: [
          { tag: "Teaser", title: "« Bientôt les inscriptions ! »", text: "Le thème, les quatre axes, la date et le lieu, avant l'ouverture des inscriptions.", src: pi("e1-teaser") },
          { tag: "Annonce", title: "« Places limitées à 60 participants »", text: "La même affiche, cette fois avec des participants et la limite de places.", src: pi("e1-annonce") },
          { tag: "Compte à rebours", title: "« JJ-07 »", text: "À une semaine de l'atelier, un rappel centré sur le compte à rebours.", src: pi("e1-jj07") },
          { tag: "Après l'atelier", title: "« Merci à tous et toutes d'avoir participé ! »", text: "La photo de groupe des participants, et l'annonce du rendez-vous suivant à Abobo.", src: pi("e1-merci") },
        ],
      },
      {
        id: "edition-2",
        name: "Atelier DRIBLE · Édition 2",
        meta: ["Samedi 29 août 2026", "8 h à 12 h", "Carrefour Abobo mobile, bibliothèque Konaté Nana"],
        text: "La deuxième édition de l'atelier, à Abobo, avec les partenaires Élan Jeune et HES. La campagne comprend aussi des visuels de sensibilisation à la protection des données, avec des gestes concrets.",
        identity: "Identité : format paysage, orange et vert, titres en lettres condensées.",
        ratio: "aspect-[10/7]",
        steps: [
          { tag: "Annonce", title: "L'affiche de l'édition 2", text: "Le thème, la date, l'horaire, le lieu et les partenaires.", src: pi("e2-annonce") },
          { tag: "Sensibilisation", title: "« Qui connaît tes goûts ? »", text: "Ce que tes likes et tes recherches révèlent, et trois réflexes : protéger ses comptes, vérifier les autorisations des applications, contrôler ses paramètres de confidentialité.", src: pi("sensi-algorithme") },
          { tag: "Sensibilisation", title: "« Cette appli est gratuite… »", text: "Où vont tes données quand une application est gratuite : lire les autorisations, refuser les accès inutiles, vérifier les paramètres. Avec la date de l'atelier.", src: pi("sensi-appli") },
          { tag: "Compte à rebours", title: "« JJ-01 »", text: "La veille de l'atelier, un dernier rappel.", src: pi("e2-jj01") },
        ],
      },
    ],
  },
  en: {
    pageTitle: "Paradigm Initiative communications",
    eyebrow: "Involvement · Paradigm Initiative Côte d'Ivoire · 2026",
    title: "Communicating about digital rights",
    intro:
      "Since June 2026, I have led communications for Paradigm Initiative's embassy in Côte d'Ivoire, headed by Ambassador Mohamed Ballo. This page presents the visuals I designed for two of the campaigns I led: both editions of the DRIBLE Côte d'Ivoire Youth workshop.",
    back: "Back to involvement",
    facts: ["Since June 2026", "5 campaigns led", "8 visuals I designed"],
    roleTitle: "My role",
    role: [
      "Coordinating communications for the embassy's digital rights activities.",
      "Leading 5 communication campaigns, starting with the DRIBLE workshop on 27 June 2026.",
    ],
    stepLabel: "Step",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "edition-1",
        name: "DRIBLE workshop · Edition 1",
        meta: ["Saturday 27 June 2026", "2 pm to 4:30 pm", "Félix Houphouët-Boigny University, Cocody"],
        text: "A workshop raising young people's awareness of digital rights, online safety and digital inclusion, organised by Paradigm Initiative through DRIBLE Côte d'Ivoire Youth. Four themes: an overview of digital rights, privacy and data protection, online safety, digital inclusion. 60 seats.",
        identity: "Identity: DRIBLE green and orange, with the logos of Paradigm Initiative and its partners on every visual.",
        ratio: "aspect-[7/6]",
        steps: [
          { tag: "Teaser", title: "“Registration opens soon!”", text: "Theme, four focus areas, date and venue, before registration opened.", src: pi("e1-teaser") },
          { tag: "Announcement", title: "“Limited to 60 participants”", text: "The same poster, now with participants and the seat limit.", src: pi("e1-annonce") },
          { tag: "Countdown", title: "“D-7”", text: "One week before the workshop, a reminder built around the countdown.", src: pi("e1-jj07") },
          { tag: "After the workshop", title: "“Thank you all for taking part!”", text: "The participants' group photo, and the announcement of the next meeting in Abobo.", src: pi("e1-merci") },
        ],
      },
      {
        id: "edition-2",
        name: "DRIBLE workshop · Edition 2",
        meta: ["Saturday 29 August 2026", "8 am to 12 pm", "Carrefour Abobo mobile, Konaté Nana library"],
        text: "The workshop's second edition, in Abobo, with partners Élan Jeune and HES. The campaign also includes awareness visuals on data protection, with practical habits.",
        identity: "Identity: landscape format, orange and green, condensed headlines.",
        ratio: "aspect-[10/7]",
        steps: [
          { tag: "Announcement", title: "The Edition 2 poster", text: "Theme, date, time, venue and partners.", src: pi("e2-annonce") },
          { tag: "Awareness", title: "“Who knows your tastes?”", text: "What your likes and searches reveal, and three habits: protect your accounts, check app permissions, control your privacy settings.", src: pi("sensi-algorithme") },
          { tag: "Awareness", title: "“This app is free…”", text: "Where your data goes when an app is free: read the permissions, refuse unnecessary access, check your settings. With the workshop date.", src: pi("sensi-appli") },
          { tag: "Countdown", title: "“D-1”", text: "The day before the workshop, a last reminder.", src: pi("e2-jj01") },
        ],
      },
    ],
  },
  },
  ccd: {
  name: "CCD",
  logo: "ccd",
  tools: [{ icon: "photoshop", fr: "Adobe Photoshop", en: "Adobe Photoshop" }, { icon: "illustrator", fr: "Adobe Illustrator", en: "Adobe Illustrator" }],
  fr: {
    pageTitle: "Communication du CCD",
    eyebrow: "Engagement · Club Communication Digitale de l'ESATIC · 2026-2027",
    title: "Faire vivre la communication d'un club",
    intro:
      "Au Club Communication Digitale de l'ESATIC, j'ai suivi la Section Design Graphique en 2024-2025, puis j'en suis devenu formateur en 2025-2026, et responsable de la communication du club en 2026-2027. Cette page présente des visuels que j'ai conçus pour la communication du club en 2026-2027.",
    back: "Retour aux engagements",
    facts: ["2025-2027", "Formateur, puis responsable de la communication", "10 visuels conçus par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Responsable de la communication du club (2026-2027).",
      "Formateur à la Section Design Graphique depuis 2025-2026, après l'avoir suivie en 2024-2025.",
    ],
    stepLabel: "Visuel",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "rentree",
        name: "Rentrée 2026-2027 : faire connaître le club",
        meta: ["Septembre à novembre 2026", "ESATIC"],
        text: "De la reprise des cours à l'Open Day du mercredi 4 novembre 2026, des visuels pour présenter le club et ses sections, inviter les étudiants à le rejoindre et annoncer les séances.",
        identity: "Identité : bleu du logo, jaune et blanc, avec l'en-tête « Club Communication Digitale de l'ESATIC » sur chaque visuel.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "Rentrée", title: "« C'est la reprise ! »", text: "Le visuel de rentrée de l'année 2026-2027.", src: cc("reprise") },
          { tag: "Open Day", title: "« Open Day »", text: "La présentation du club et de ses sections : mercredi 4 novembre 2026, 17 h, amphithéâtre de l'ESATIC.", src: cc("open-day") },
          { tag: "Recrutement", title: "« Intégrez le club »", text: "Un QR code pour rejoindre le club, avec les logiciels utilisés dans ses sections.", src: cc("integrez") },
          { tag: "Séances", title: "« Rendez-vous ce soir »", text: "L'annonce d'une séance : design graphique en SRIT 1A, prototypage d'application en SRIT 1B, à 18 h.", src: cc("seances") },
        ],
      },
      {
        id: "canaux",
        name: "Ouvrir de nouveaux canaux",
        meta: ["2026-2027", "WhatsApp et Intevoo"],
        text: "Le club a ouvert une chaîne WhatsApp et une communauté sur Intevoo. Les visuels de lancement montrent chaque espace sur un téléphone et y renvoient par un QR code.",
        identity: "Identité : mise en scène sur téléphone, couleurs propres à chaque plateforme.",
        ratio: "aspect-square",
        steps: [
          { tag: "WhatsApp", title: "« On a mis dans chaîne WhatsApp maintenant hein !! »", text: "Le lancement de la chaîne WhatsApp du club, avec un appel à activer les notifications.", src: cc("whatsapp") },
          { tag: "Intevoo", title: "« Nous sommes sur Intevoo aussi !! »", text: "Le lancement de la communauté du club sur Intevoo, pour suivre son actualité et ses coulisses.", src: cc("intevoo") },
        ],
      },
      {
        id: "rendez-vous",
        name: "Rythmer la semaine",
        meta: ["Publications régulières", "2026-2027"],
        text: "Des publications récurrentes pour garder le lien avec les étudiants : le début de semaine, le week-end et la période d'examens. En octobre, le visuel du lundi reprend le ruban rose d'Octobre rose.",
        identity: "Identité : une couleur dominante par visuel, avec la même signature du club.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "Lundi", title: "« Bonjour lundi »", text: "Le visuel du lundi en octobre, avec le ruban d'Octobre rose.", src: cc("lundi-octobre-rose") },
          { tag: "Début de semaine", title: "« Bon début de semaine »", text: "Un rappel du lundi : le temps est précieux.", src: cc("debut-semaine") },
          { tag: "Week-end", title: "« Bon week-end !! »", text: "Se reposer, sans perdre de vue la préparation des examens.", src: cc("week-end") },
          { tag: "Examens", title: "« Bonne chance pour les examens »", text: "Les encouragements du club pour les examens du semestre impair (partie 1), en 2026-2027.", src: cc("examens") },
        ],
      },
    ],
  },
  en: {
    pageTitle: "CCD communications",
    eyebrow: "Involvement · ESATIC Digital Communication Club · 2026-2027",
    title: "Running a club's communications",
    intro:
      "At ESATIC's Digital Communication Club, I took the Graphic Design Section in 2024-2025, then became one of its trainers in 2025-2026 and the club's communications lead in 2026-2027. This page presents visuals I designed for the club's communications in 2026-2027.",
    back: "Back to involvement",
    facts: ["2025-2027", "Trainer, then communications lead", "10 visuals I designed"],
    roleTitle: "My role",
    role: [
      "Communications lead of the club (2026-2027).",
      "Trainer in the Graphic Design Section since 2025-2026, after taking it in 2024-2025.",
    ],
    stepLabel: "Visual",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "rentree",
        name: "Back to school 2026-2027: making the club known",
        meta: ["September to November 2026", "ESATIC"],
        text: "From the start of classes to the Open Day on Wednesday 4 November 2026, visuals to present the club and its sections, invite students to join and announce sessions.",
        identity: "Identity: the logo's blue, yellow and white, with the “Club Communication Digitale de l'ESATIC” header on every visual.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "Back to school", title: "“C'est la reprise!” (We're back!)", text: "The back-to-school visual for 2026-2027.", src: cc("reprise") },
          { tag: "Open Day", title: "“Open Day”", text: "The presentation of the club and its sections: Wednesday 4 November 2026, 5 pm, ESATIC lecture hall.", src: cc("open-day") },
          { tag: "Recruitment", title: "“Intégrez le club” (Join the club)", text: "A QR code to join the club, with the software used in its sections.", src: cc("integrez") },
          { tag: "Sessions", title: "“Rendez-vous ce soir” (See you tonight)", text: "A session announcement: graphic design in SRIT 1A, app prototyping in SRIT 1B, at 6 pm.", src: cc("seances") },
        ],
      },
      {
        id: "canaux",
        name: "Opening new channels",
        meta: ["2026-2027", "WhatsApp and Intevoo"],
        text: "The club opened a WhatsApp channel and a community on Intevoo. The launch visuals show each space on a phone and link to it with a QR code.",
        identity: "Identity: phone mock-ups, in each platform's own colours.",
        ratio: "aspect-square",
        steps: [
          { tag: "WhatsApp", title: "The WhatsApp channel", text: "The launch of the club's WhatsApp channel, asking followers to turn on notifications.", src: cc("whatsapp") },
          { tag: "Intevoo", title: "The Intevoo community", text: "The launch of the club's community on Intevoo, to follow its news and behind the scenes.", src: cc("intevoo") },
        ],
      },
      {
        id: "rendez-vous",
        name: "Setting the weekly rhythm",
        meta: ["Regular posts", "2026-2027"],
        text: "Recurring posts to stay in touch with students: the start of the week, the weekend and exam time. In October, the Monday visual features the pink ribbon of Pink October.",
        identity: "Identity: one dominant colour per visual, with the same club signature.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "Monday", title: "“Bonjour lundi” (Hello Monday)", text: "The Monday visual in October, with the Pink October ribbon.", src: cc("lundi-octobre-rose") },
          { tag: "Start of the week", title: "“Bon début de semaine” (Have a good week)", text: "A Monday reminder: time is precious.", src: cc("debut-semaine") },
          { tag: "Weekend", title: "“Bon week-end!!” (Have a good weekend)", text: "Rest, without losing sight of exam preparation.", src: cc("week-end") },
          { tag: "Exams", title: "“Bonne chance pour les examens” (Good luck with your exams)", text: "The club's encouragement for the odd-semester exams (part 1), 2026-2027.", src: cc("examens") },
        ],
      },
    ],
  },
  },
  a2e: {
  name: "A2E",
  logo: "a2e",
  tools: [{ icon: "photoshop", fr: "Adobe Photoshop", en: "Adobe Photoshop" }, { icon: "illustrator", fr: "Adobe Illustrator", en: "Adobe Illustrator" }],
  fr: {
    pageTitle: "Communication de l'A2E",
    eyebrow: "Engagement · Association Estudiantine de l'ESATIC · 2025-2027",
    title: "Communiquer pour les étudiants de l'ESATIC",
    intro:
      "À l'Association Estudiantine de l'ESATIC (A2E), anciennement Conseil Estudiantin (C2E), j'ai été graphiste au sein de la communication en 2025-2026. Depuis 2026-2027, je fais partie du comité digital. Cette page présente des visuels que j'ai conçus pour l'association, de la Semaine de l'Innovation à IT Connect.",
    back: "Retour aux engagements",
    facts: ["2025-2027", "Graphiste, puis comité digital", "6 visuels conçus par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Graphiste au sein de la communication de l'association (2025-2026).",
      "Membre du comité digital depuis 2026-2027 : développement d'applications pour l'association, dont je prends en charge la partie sécurité.",
    ],
    stepLabel: "Visuel",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "semaine-innovation",
        name: "Semaine de l'Innovation 2026",
        meta: ["2026", "ESATIC"],
        text: "La Semaine de l'Innovation 2026 de l'ESATIC, sur le thème « Innovation numérique, talents et partenariats stratégiques : co-construire les solutions de demain », avec le Salon de l'innovation, le hackathon Technovore et les JETIC.",
        identity: "Identité : blanc et bleu, univers technologique (réalité virtuelle, main robotique), logos de l'ESATIC et du C2E.",
        ratio: "aspect-[4/3]",
        steps: [
          { tag: "Thème", title: "La bannière du thème", text: "Le thème de l'édition 2026, en format bannière.", src: ae("innovation-theme") },
          { tag: "Compte à rebours", title: "« Jour J-02 »", text: "À deux jours de l'ouverture, avec les logos des activités de la semaine.", src: ae("innovation-j02") },
        ],
      },
      {
        id: "it-connect",
        name: "IT Connect · Journée parrains-filleuls",
        meta: ["6 juin 2026", "Amphithéâtre de l'ESATIC"],
        text: "Une journée qui réunit parrains et filleuls, avec une conférence professionnelle sur l'insertion dans les métiers de l'IT. Partenaires présents sur les visuels : NextGen Education, le Club DSI Côte d'Ivoire, IT Foundation et VINCI Energies.",
        identity: "Identité : dégradés de bleu, lettrage technologique d'IT Connect.",
        ratio: "aspect-[9/10]",
        steps: [
          { tag: "Compte à rebours", title: "« Jour J-10 »", text: "Dix jours avant l'événement, un visuel sobre centré sur la date.", src: ae("itconnect-j10") },
          { tag: "Conférence", title: "« Conférence professionnelle »", text: "L'annonce de l'intervention de Mme Tiehouo Brou, responsable des ressources humaines de VINCI Energies Côte d'Ivoire : « Les métiers de l'IT en 2026 : comment réussir son insertion professionnelle ? », de 8 h 45 à 9 h 30.", src: ae("itconnect-conference") },
        ],
      },
      {
        id: "association",
        name: "La vie de l'association",
        meta: ["2026", "C2E devient A2E"],
        text: "Le Conseil Estudiantin de l'ESATIC est devenu l'Association Estudiantine de l'ESATIC. Un visuel explique ce changement de nom, puis un appel invite les étudiants à rejoindre le bureau.",
        identity: "Identité : les couleurs du logo de l'A2E, bleu ciel, jaune et bleu nuit.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "Nouveau nom", title: "« Nouveau nom, même engagement, nouvelle étape »", text: "Le passage du C2E à l'A2E, avec les deux logos côte à côte.", src: ae("c2e-a2e") },
          { tag: "Recrutement", title: "« Rejoins le bureau de l'A2E »", text: "Un appel à candidatures pour le bureau, avec un QR code et une date limite.", src: ae("rejoins-bureau") },
        ],
      },
    ],
  },
  en: {
    pageTitle: "A2E communications",
    eyebrow: "Involvement · ESATIC Student Association · 2025-2027",
    title: "Communicating for ESATIC's students",
    intro:
      "At ESATIC's Student Association (A2E), formerly the Student Council (C2E), I was a graphic designer in the communications team in 2025-2026. Since 2026-2027, I have been on the digital committee. This page presents visuals I designed for the association, from Innovation Week to IT Connect.",
    back: "Back to involvement",
    facts: ["2025-2027", "Graphic designer, then digital committee", "6 visuals I designed"],
    roleTitle: "My role",
    role: [
      "Graphic designer in the association's communications team (2025-2026).",
      "Member of the digital committee since 2026-2027: building apps for the association, where I handle security.",
    ],
    stepLabel: "Visual",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "semaine-innovation",
        name: "Innovation Week 2026",
        meta: ["2026", "ESATIC"],
        text: "ESATIC's Innovation Week 2026, themed “Digital innovation, talent and strategic partnerships: co-building tomorrow's solutions”, with the Innovation Fair, the Technovore hackathon and the JETIC.",
        identity: "Identity: white and blue, a tech universe (virtual reality, robotic hand), with the ESATIC and C2E logos.",
        ratio: "aspect-[4/3]",
        steps: [
          { tag: "Theme", title: "The theme banner", text: "The 2026 theme, as a banner.", src: ae("innovation-theme") },
          { tag: "Countdown", title: "“D-2”", text: "Two days before the opening, with the logos of the week's activities.", src: ae("innovation-j02") },
        ],
      },
      {
        id: "it-connect",
        name: "IT Connect · Mentors and mentees day",
        meta: ["6 June 2026", "ESATIC lecture hall"],
        text: "A day bringing mentors and mentees together, with a professional talk on getting into IT careers. Partners shown on the visuals: NextGen Education, Club DSI Côte d'Ivoire, IT Foundation and VINCI Energies.",
        identity: "Identity: blue gradients and IT Connect's tech-style lettering.",
        ratio: "aspect-[9/10]",
        steps: [
          { tag: "Countdown", title: "“D-10”", text: "Ten days before the event, a clean visual built around the date.", src: ae("itconnect-j10") },
          { tag: "Talk", title: "“Professional talk”", text: "The announcement of the talk by Ms Tiehouo Brou, HR manager at VINCI Energies Côte d'Ivoire: “IT careers in 2026: how to succeed in getting your first job?”, from 8:45 to 9:30 am.", src: ae("itconnect-conference") },
        ],
      },
      {
        id: "association",
        name: "Association life",
        meta: ["2026", "C2E becomes A2E"],
        text: "ESATIC's Student Council became ESATIC's Student Association. One visual explains the change of name, then a call invites students to join the board.",
        identity: "Identity: the A2E logo colours, sky blue, yellow and midnight blue.",
        ratio: "aspect-[14/15]",
        steps: [
          { tag: "New name", title: "“New name, same commitment, new chapter”", text: "The move from C2E to A2E, with both logos side by side.", src: ae("c2e-a2e") },
          { tag: "Recruitment", title: "“Join the A2E board”", text: "A call for board applications, with a QR code and a deadline.", src: ae("rejoins-bureau") },
        ],
      },
    ],
  },
  },
  it13: {
  name: "IT13",
  logo: "it13",
  tools: [{ icon: "illustrator", fr: "Adobe Illustrator · logo et affiches", en: "Adobe Illustrator · logo and posters" }, { icon: "photoshop", fr: "Adobe Photoshop · affiches", en: "Adobe Photoshop · posters" }],
  fr: {
    pageTitle: "Identité et communication de la promotion IT13",
    eyebrow: "Engagement · Promotion IT13 de l'ESATIC · 2026-2027",
    title: "Donner une identité à ma promotion",
    intro:
      "J'ai conçu le logo de la promotion IT13, la 13e promotion de l'ESATIC. En 2026-2027, je fais partie de l'équipe communication du bureau de la promotion. Cette page présente le logo et des visuels que j'ai conçus pour le bureau.",
    back: "Retour aux engagements",
    facts: ["Logo de la promotion", "Équipe communication du bureau · 2026-2027", "2 affiches conçues par moi"],
    roleTitle: "Mon rôle",
    role: [
      "Concevoir le logo de la promotion, sur Illustrator.",
      "Membre de l'équipe communication du bureau de la promotion (2026-2027).",
    ],
    stepLabel: "Visuel",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "logo",
        name: "Le logo de la promotion",
        meta: ["Adobe Illustrator", "IT13 · 13e promotion de l'ESATIC"],
        text: "Le sigle IT13 en lettres italiques, dans des dégradés de bleu avec une touche d'or sur le 3, au-dessus de la mention « 13e promotion de l'ESATIC ».",
        identity: "Il signe aujourd'hui les visuels du bureau de la promotion.",
        ratio: "aspect-[2/1]",
        steps: [
          { tag: "Logo", title: "Le logo IT13", text: "Conçu sur Illustrator.", src: it("logo-it13") },
        ],
      },
      {
        id: "bureau",
        name: "Les visuels du bureau 2026-2027",
        meta: ["Octobre et novembre 2026", "ESATIC"],
        text: "Les visuels du bureau de la promotion : l'accueil des nouveaux étudiants en ING1 et en L3, puis une campagne de sensibilisation pour Novembre bleu.",
        identity: "Identité : bleu nuit, bleu et jaune, avec le logo IT13 en tête de chaque visuel.",
        ratio: "aspect-[9/10]",
        steps: [
          { tag: "Accueil", title: "« Accueil des nouveaux ING1 et L3 »", text: "Le jeudi 15 octobre 2026, à partir de 17 h, dans l'amphithéâtre : jeux, échanges et partage, moments de convivialité.", src: it("accueil-nouveaux") },
          { tag: "Sensibilisation", title: "« Novembre bleu »", text: "Ensemble contre le cancer de la prostate : briser les tabous, parce que le dépistage sauve des vies.", src: it("novembre-bleu") },
        ],
      },
    ],
  },
  en: {
    pageTitle: "IT13 cohort identity and communications",
    eyebrow: "Involvement · ESATIC's IT13 cohort · 2026-2027",
    title: "Giving my cohort an identity",
    intro:
      "I designed the logo of IT13, ESATIC's 13th cohort. In 2026-2027, I am on the communications team of the cohort's board. This page presents the logo and visuals I designed for the board.",
    back: "Back to involvement",
    facts: ["Cohort logo", "Board communications team · 2026-2027", "2 posters I designed"],
    roleTitle: "My role",
    role: [
      "Designing the cohort's logo, in Illustrator.",
      "Member of the communications team of the cohort's board (2026-2027).",
    ],
    stepLabel: "Visual",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "logo",
        name: "The cohort logo",
        meta: ["Adobe Illustrator", "IT13 · ESATIC's 13th cohort"],
        text: "The IT13 initials in italic letters, in shades of blue with a touch of gold on the 3, above the words “13e promotion de l'ESATIC”.",
        identity: "It now signs the visuals of the cohort's board.",
        ratio: "aspect-[2/1]",
        steps: [
          { tag: "Logo", title: "The IT13 logo", text: "Designed in Illustrator.", src: it("logo-it13") },
        ],
      },
      {
        id: "bureau",
        name: "The board's visuals, 2026-2027",
        meta: ["October and November 2026", "ESATIC"],
        text: "Visuals for the cohort's board: welcoming new ING1 and L3 students, then an awareness campaign for Blue November.",
        identity: "Identity: midnight blue, blue and yellow, with the IT13 logo at the top of every visual.",
        ratio: "aspect-[9/10]",
        steps: [
          { tag: "Welcome", title: "“Welcoming the new ING1 and L3 students”", text: "Thursday 15 October 2026, from 5 pm, in the lecture hall: games, exchanges and good times together.", src: it("accueil-nouveaux") },
          { tag: "Awareness", title: "“Novembre bleu” (Blue November)", text: "Together against prostate cancer: breaking taboos, because screening saves lives.", src: it("novembre-bleu") },
        ],
      },
    ],
  },
  },
  ameshop: {
  name: "AME SHOP",
  logo: "ameshop",
  tools: [{ icon: "photoshop", fr: "Adobe Photoshop", en: "Adobe Photoshop" }, { icon: "illustrator", fr: "Adobe Illustrator", en: "Adobe Illustrator" }],
  fr: {
    pageTitle: "Les affiches de vente d'AME SHOP",
    eyebrow: "Projet personnel · AME SHOP",
    title: "Concevoir les affiches de mon activité de vente",
    intro:
      "AME SHOP est mon activité de vente auprès des étudiants : des calculatrices Casio et des livrets de préparation aux concours, que je revends. J'ai conçu toutes les affiches.",
    back: "Retour aux engagements",
    facts: ["Calculatrices et livrets de concours", "4 affiches conçues par moi", "Vente à l'ESATIC et via WhatsApp"],
    roleTitle: "Mon rôle",
    role: [
      "Revendre aux étudiants des calculatrices et des livrets de préparation aux concours, conçus par d'autres éditeurs.",
      "Concevoir les affiches de vente, sur Photoshop et Illustrator.",
      "Suivre les ventes, le stock et les frais de transport.",
    ],
    stepLabel: "Visuel",
    zoom: "Agrandir le visuel",
    sections: [
      {
        id: "concours",
        name: "Concours de l'ESATIC et de l'INP-HB 2026",
        meta: ["Livrets de préparation", "Licences et masters"],
        text: "Des livrets de préparation aux concours d'entrée : selon le livret, résumés de cours, exercices, anciens sujets et corrigés. Je les revends ; ils sont conçus par d'autres éditeurs.",
        identity: "Identité : fond clair à motif de formules, bleu vif, jaune et cyan pour les prix, logo en tête.",
        ratio: "aspect-square",
        steps: [
          { tag: "Lancement", title: "« La préparation, c'est maintenant ! »", text: "Les livrets pour les licences et les masters, de 3 000 à 8 000 F selon le niveau, avec 10 % de réduction avant le 25 juillet.", src: sh("preparation") },
          { tag: "Offre", title: "« Concours INPHB-ESATIC »", text: "Les documents à 5 000 F, et une promotion à 4 500 F pour les dix premiers.", src: sh("inphb-esatic") },
          { tag: "Filières payantes", title: "« Préparez bien les formations payantes ! »", text: "Le livret des concours des filières payantes (licence 3 et master 1), à 3 000 F.", src: sh("filieres-payantes") },
        ],
      },
      {
        id: "rentree",
        name: "La rentrée : calculatrices Casio",
        meta: ["Calculatrices scientifiques et graphiques", "ESATIC · Treichville"],
        text: "Des calculatrices Casio à 5 000 et 10 000 F, à retirer à l'ESATIC ou à Treichville, ou à commander sur WhatsApp.",
        identity: "Identité : blanc et rouge, en écho à la marque Casio.",
        ratio: "aspect-square",
        steps: [
          { tag: "Rentrée", title: "« C'est la rentrée ! »", text: "Les calculatrices Casio à bon prix, 5 000 ou 10 000 F.", src: sh("calculatrices") },
        ],
      },
    ],
    credits: "Les livrets visibles sur les affiches sont des produits d'autres éditeurs, que je revends. Les marques et les photos d'illustration appartiennent à leurs auteurs.",
  },
  en: {
    pageTitle: "AME SHOP sales posters",
    eyebrow: "Personal project · AME SHOP",
    title: "Designing the posters for my student sales activity",
    intro:
      "AME SHOP is my sales activity for students: Casio calculators and entrance-exam prep booklets, which I resell. I designed every poster.",
    back: "Back to involvement",
    facts: ["Calculators and exam prep booklets", "4 posters I designed", "Sold at ESATIC and via WhatsApp"],
    roleTitle: "My role",
    role: [
      "Reselling calculators and entrance-exam prep booklets, made by other publishers, to students.",
      "Designing the sales posters, in Photoshop and Illustrator.",
      "Tracking sales, stock and shipping costs.",
    ],
    stepLabel: "Visual",
    zoom: "Enlarge the visual",
    sections: [
      {
        id: "concours",
        name: "ESATIC and INP-HB entrance exams, 2026",
        meta: ["Prep booklets", "Bachelor's and master's levels"],
        text: "Entrance-exam prep booklets: depending on the booklet, course summaries, exercises, past papers and answers. I resell them; other publishers make them.",
        identity: "Identity: light background with a formula pattern, bright blue, yellow and cyan for prices, logo at the top.",
        ratio: "aspect-square",
        steps: [
          { tag: "Launch", title: "“Preparation starts now!”", text: "Booklets for bachelor's and master's levels, from 3,000 to 8,000 F depending on the level, with 10% off before 25 July.", src: sh("preparation") },
          { tag: "Offer", title: "“INPHB-ESATIC entrance exam”", text: "Documents at 5,000 F, with a 4,500 F deal for the first ten buyers.", src: sh("inphb-esatic") },
          { tag: "Fee-paying tracks", title: "“Prepare well for the fee-paying programmes!”", text: "The booklet for the fee-paying tracks' exams (3rd-year bachelor's and 1st-year master's), at 3,000 F.", src: sh("filieres-payantes") },
        ],
      },
      {
        id: "rentree",
        name: "Back to school: Casio calculators",
        meta: ["Scientific and graphing calculators", "ESATIC · Treichville"],
        text: "Casio calculators at 5,000 and 10,000 F, to pick up at ESATIC or in Treichville, or to order on WhatsApp.",
        identity: "Identity: white and red, echoing the Casio brand.",
        ratio: "aspect-square",
        steps: [
          { tag: "Back to school", title: "“It's back to school!”", text: "Casio calculators at a good price, 5,000 or 10,000 F.", src: sh("calculatrices") },
        ],
      },
    ],
    credits: "The booklets shown on the posters are products of other publishers, which I resell. Brands and illustration photos belong to their owners.",
  },
  },
};
