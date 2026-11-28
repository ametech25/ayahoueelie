// data/portfolioData.js
// ─── SOURCE UNIQUE DE DONNÉES ─────────────────────────────────────────────────
// Règle : rien n'apparaît ici sans preuve (CV, projet, badge). Si une info n'est
// pas vérifiable, elle va dans "nextSteps" ou n'apparaît pas.
// Synchronisé avec : public/pdf/CV_AYAHOUE_ELIE_CYBERSECURITE.pdf (nov. 2026)

export const personalInfo = {
  firstName: "Élie",
  lastName: "AYAHOUÉ",
  fullName: "Mawuflimi Élie AYAHOUÉ",
  role: "Étudiant en Cybersécurité & Intelligence Artificielle",
  school: "ESATIC · Licence 3 CSIA",
  location: "Abidjan, Côte d'Ivoire",
  headline: "Sécurité applicative aujourd'hui, sécurité Cloud demain.",
  pitch:
    "Étudiant en Licence 3 Cybersécurité et IA à l'ESATIC, je me forme au test d'intrusion web et à la sécurité des réseaux, avec un cap clair : la sécurité des infrastructures Cloud. Je recherche un stage en cybersécurité pour mettre ces bases à l'épreuve du terrain.",
  availability: "Ouvert aux stages en cybersécurité",
  profileImage: "/images/profil.jpg",
  email: "ametech06@gmail.com",
  whatsapp: "2250707612092",
  linkedin: "https://www.linkedin.com/in/ayahoueelie",
  github: "https://github.com/ametech25",
  cvPath: "/pdf/CV_AYAHOUE_ELIE_CYBERSECURITE.pdf",
};

// ─── TRAJECTOIRE ──────────────────────────────────────────────────────────────
export const trajectory = [
  {
    step: "01",
    label: "Fondations",
    title: "Réseaux & systèmes",
    text: "TCP/IP, modèle OSI, VLAN et routage sous Cisco Packet Tracer, Linux et Windows. Parcours Cisco NetAcad en cours.",
    state: "acquis",
  },
  {
    step: "02",
    label: "Aujourd'hui",
    title: "Sécurité applicative",
    text: "Tests d'intrusion web en laboratoire (OWASP ZAP, WebGoat) : injections SQL, XSS, analyse de sessions. Référentiel OWASP Top 10.",
    state: "en cours",
  },
  {
    step: "03",
    label: "Cap",
    title: "Sécurité Cloud",
    text: "IAM, architectures sécurisées et gouvernance des environnements Azure, AWS et OCI. Premiers modules suivis, labs à documenter.",
    state: "objectif",
  },
];

// ─── PROJETS (format étude de cas) ────────────────────────────────────────────
export const projects = [
  {
    id: "waveguard",
    code: "APP · 2026–2027",
    title: "WaveGuard — VigieCrue",
    summary:
      "Solution numérique de prévention et de gestion des risques d'inondation en Côte d'Ivoire, conçue dans le cadre de l'Apprentissage Par Projet de l'ESATIC.",
    role: "Chef d'équipe",
    contributions: [
      "Coordination de l'équipe, répartition des tâches et suivi de l'avancement",
    ],
    stack: ["Gestion de projet", "Maquettage", "Cloud", "Sécurité"],
    status: "En cours",
    note: "Architecture et résultats publiés à la livraison du projet.",
    link: null,
  },
  {
    id: "appsec-lab",
    code: "LAB · 2026",
    title: "Lab AppSec — OWASP WebGoat",
    summary:
      "Exploitation contrôlée de vulnérabilités web dans un environnement volontairement vulnérable, puis analyse des correctifs.",
    role: "Projet personnel",
    contributions: [
      "Injections SQL et XSS reproduites et expliquées",
      "Interception et analyse du trafic avec OWASP ZAP (sessions, cookies)",
    ],
    stack: ["Kali Linux", "OWASP ZAP", "WebGoat", "OWASP Top 10"],
    status: "Write-up en préparation",
    note: "Le write-up détaillera pour chaque faille : cause, impact et correction côté serveur.",
    link: null,
  },
  {
    id: "eburni-kan",
    code: "APP 2 · janv.–mai 2026",
    title: "EBURNI-KAN",
    summary:
      "Application mobile d'apprentissage des langues ivoiriennes (dioula, baoulé), réalisée en équipe.",
    role: "Frontend & interface",
    contributions: [
      "Conception de l'interface et intégration du frontend",
      "Validation des formulaires et attention portée aux entrées utilisateur",
    ],
    stack: ["HTML/CSS", "JavaScript", "TypeScript"],
    status: "Terminé",
    lesson:
      "La validation côté client améliore l'expérience mais ne protège rien : un attaquant la contourne en une requête. La sécurité se joue côté serveur (validation, encodage en sortie).",
    link: null,
  },
  {
    id: "tit",
    code: "APP 1 · janv.–mai 2025",
    title: "T.IT",
    summary:
      "Application web de sensibilisation au développement durable : mesurer, suivre et réduire son empreinte écologique.",
    role: "Frontend & interface",
    contributions: ["Conception de l'interface et intégration du frontend"],
    stack: ["HTML/CSS", "JavaScript"],
    status: "Terminé",
    link: "http://ange-maker533.github.io/",
    linkLabel: "Voir le site de l'équipe",
  },
];

// ─── CERTIFICATIONS & FORMATIONS ──────────────────────────────────────────────
// "obtenu" = badge vérifiable ; "suivi" = module de formation (pas une certification)
export const credentials = {
  obtained: [
    { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", year: "2026", kind: "Badge" },
    { name: "CCNA v7 — Introduction to Networks", issuer: "Cisco Networking Academy", year: "2026", kind: "Cours 1/3" },
    { name: "Python Essentials 1", issuer: "Cisco Networking Academy", year: "2026", kind: "Badge" },
    { name: "Décrire les concepts cloud", issuer: "Microsoft Learn · parcours AZ-900", year: "2026", kind: "Module" },
  ],
  next: [
    { name: "CCNA v7 — SRWE & ENSA", issuer: "Cisco Networking Academy", target: "Fin du parcours CCNA" },
    { name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft", target: "Première certification Cloud" },
    { name: "AWS Cloud Practitioner / OCI Foundations", issuer: "AWS · Oracle", target: "Ouverture multi-cloud" },
  ],
};

// ─── COMPÉTENCES PAR NIVEAU RÉEL ──────────────────────────────────────────────
export const skillLevels = [
  {
    level: "Pratiqué",
    hint: "Utilisé en lab, en projet ou en stage",
    groups: [
      { name: "Sécurité offensive", items: ["Kali Linux", "Nmap", "OWASP ZAP", "WebGoat", "Wireshark"] },
      { name: "Réseaux", items: ["Cisco Packet Tracer", "VLAN", "Routage", "TCP/IP"] },
      { name: "Dev & outils", items: ["Python", "HTML/CSS", "JavaScript", "Git/GitHub"] },
      { name: "Support", items: ["Windows 10/11", "Diagnostic matériel"] },
    ],
  },
  {
    level: "Bases",
    hint: "Étudié en cours, à consolider par la pratique",
    groups: [
      { name: "Sécurité", items: ["OWASP Top 10", "Analyse des risques", "Cryptographie", "Pare-feu", "IDS/IPS"] },
      { name: "Systèmes & données", items: ["Linux", "Windows Server", "SQL/MySQL", "PHP", "TypeScript", "Pandas"] },
    ],
  },
  {
    level: "En apprentissage",
    hint: "Le cap : sécurité Cloud",
    groups: [{ name: "Cloud", items: ["Concepts Cloud", "IAM", "Microsoft Azure", "AWS", "Oracle Cloud (OCI)"] }],
  },
];

// ─── PARCOURS ─────────────────────────────────────────────────────────────────
export const education = [
  {
    period: "2024 — 2027",
    title: "Licence Cybersécurité & Intelligence Artificielle (CSIA)",
    org: "ESATIC — École Supérieure Africaine des TIC, Abidjan",
    detail: "En 3ᵉ année. Réseaux, sécurité des systèmes, hacking éthique, sécurité Cloud, IA.",
    current: true,
  },
  {
    period: "2024",
    title: "Baccalauréat série C",
    org: "Lycée Municipal Yakassé-Attobrou",
    detail: "Mathématiques et sciences physiques.",
  },
];

export const experience = [
  {
    period: "Juil. — août 2025",
    title: "Stagiaire technicien informatique",
    org: "Perfeckt Group, Abidjan",
    tasks: [
      "Diagnostic et résolution de pannes matérielles et logicielles sur plus de 10 postes",
      "Installation et configuration de Windows 10/11 et des logiciels ; support aux utilisateurs",
    ],
  },
];

export const languages = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "B1 — en progression (anglais technique)" },
];

// ─── INITIATIVES & ENGAGEMENTS ────────────────────────────────────────────────
export const initiatives = [
  {
    title: "AMÉ TECH",
    role: "Fondateur",
    text: "Média de veille et de vulgarisation technologique : cybersécurité, Cloud, IA, réseaux. Plus de 1 000 abonnés sur la chaîne WhatsApp.",
    link: "https://whatsapp.com/channel/0029Vb5mIU9AzNbp95wc8C2a",
    linkLabel: "Voir la chaîne",
  },
  {
    title: "Délégué de classe",
    role: "Licence 2 & 3 CSIA · 2025 — présent",
    text: "Interface entre la promotion et l'administration de l'ESATIC.",
  },
  {
    title: "Club Communication Digitale",
    role: "Responsable communication · 2025 — présent",
    text: "Pilotage de la communication du club et coordination des équipes graphisme et vidéo.",
  },
  {
    title: "Association des Étudiants de l'ESATIC",
    role: "Membre de la communication · 2025 — présent",
    text: "Communication du bureau et des événements étudiants.",
  },
];

export const behanceProjects = [
  {
    title: "Quelques projets 2026",
    href: "https://www.behance.net/gallery/258470169/QUELQUES-PROJETS-2026-%28Vacances-Mi-Novembre%29",
  },
  {
    title: "Mes premiers pas en design",
    href: "https://www.behance.net/gallery/258469495/MES-PREMIERS-PAS-EN-DESIGN",
  },
];

export const events = [
  "French Tech Abidjan Forum",
  "Lancement d'AMBRA Cloud — Abidjan",
  "Vibeathon Côte d'Ivoire",
  "Digital Rights Academy — Zambie",
];

export const ameTechLinks = [
  { label: "WhatsApp", href: "https://whatsapp.com/channel/0029Vb5mIU9AzNbp95wc8C2a" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61578594366189" },
  { label: "Instagram", href: "https://www.instagram.com/ame_tech25" },
  { label: "TikTok", href: "https://www.tiktok.com/@ame_tech25" },
  { label: "X", href: "https://x.com/ame_tech25" },
  { label: "YouTube", href: "https://youtube.com/@ame_tech25" },
];

// ─── CRÉATIONS (sélection : tech, ESATIC, institutionnel) ─────────────────────
export const visualCreations = [
  { id: "c1", title: "Semaine de l'Innovation — affiche thème", image: "/images/affiches/3.webp", category: "Événement tech" },
  { id: "c2", title: "Semaine de l'Innovation — teasing J-2", image: "/images/affiches/5.webp", category: "Événement tech" },
  { id: "c3", title: "IT Connect — teasing J-10", image: "/images/affiches/22.webp", category: "Événement tech" },
  { id: "c4", title: "Panel professionnel — IT Connect", image: "/images/affiches/13.webp", category: "Conférence" },
  { id: "c5", title: "Conférence « Les métiers de l'IT en 2026 »", image: "/images/affiches/32.webp", category: "Conférence" },
  { id: "c6", title: "Jeunesse, sécurité et intégrité — cybercriminalité", image: "/images/affiches/20.webp", category: "Sensibilisation" },
  { id: "c7", title: "Atelier droits numériques — Paradigm Initiative", image: "/images/affiches/26.webp", category: "Sensibilisation" },
  { id: "c8", title: "Dépliant Journée carrière — recto", image: "/images/affiches/7.webp", category: "Édition" },
  { id: "c9", title: "Dépliant Journée carrière — verso", image: "/images/affiches/8.webp", category: "Édition" },
];

export function whatsappUrl() {
  return `https://wa.me/${personalInfo.whatsapp}`;
}
