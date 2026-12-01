// Logos d'outils en couleurs officielles (fichiers dans /images/tools).
// Sources : Devicon (MIT) pour les logos en couleur ; Simple Icons (CC0) pour ZAP, OWASP,
// Wireshark, Cisco, Espressif et le « O » d'Oracle, dans la couleur de chaque marque.
// Variante « -dark » (version claire officielle) pour les logos illisibles sur fond sombre.
// Chemins écrits en entier : l'aperçu autonome remplace ces chaînes par les fichiers.
// Les marques restent la propriété de leurs détenteurs ; usage indicatif.
const T = {
  kali: { t: "Kali Linux", src: "/images/tools/kali.svg", w: 543, h: 411 },
  python: { t: "Python", src: "/images/tools/python.svg", w: 437, h: 482 },
  html: { t: "HTML5", src: "/images/tools/html.svg", w: 470, h: 529 },
  css: { t: "CSS3", src: "/images/tools/css.svg", w: 472, h: 531 },
  js: { t: "JavaScript", src: "/images/tools/js.svg", w: 531, h: 531 },
  git: { t: "Git", src: "/images/tools/git.svg", w: 535, h: 535 },
  github: { t: "GitHub", src: "/images/tools/github.svg", dark: "/images/tools/github-dark.svg", w: 512, h: 500 },
  windows: { t: "Windows", src: "/images/tools/windows.svg", w: 543, h: 543 },
  linux: { t: "Linux", src: "/images/tools/linux.webp", w: 112, h: 128 },
  mysql: { t: "MySQL", src: "/images/tools/mysql.svg", dark: "/images/tools/mysql-dark.svg", w: 542, h: 532 },
  php: { t: "PHP", src: "/images/tools/php.svg", w: 543, h: 300 },
  ts: { t: "TypeScript", src: "/images/tools/ts.svg", w: 530, h: 530 },
  pandas: { t: "pandas", src: "/images/tools/pandas.svg", dark: "/images/tools/pandas-dark.svg", w: 353, h: 543 },
  azure: { t: "Azure", src: "/images/tools/azure.svg", w: 536, h: 507 },
  aws: { t: "AWS", src: "/images/tools/aws.svg", dark: "/images/tools/aws-dark.svg", w: 537, h: 333 },
  photoshop: { t: "Photoshop", src: "/images/tools/photoshop.svg", w: 543, h: 530 },
  illustrator: { t: "Illustrator", src: "/images/tools/illustrator.svg", w: 543, h: 530 },
  zap: { t: "ZAP", src: "/images/tools/zap.svg", w: 499, h: 499 },
  owasp: { t: "OWASP", src: "/images/tools/owasp.svg", dark: "/images/tools/owasp-dark.svg", w: 499, h: 499 },
  wireshark: { t: "Wireshark", src: "/images/tools/wireshark.svg", w: 499, h: 499 },
  cisco: { t: "Cisco", src: "/images/tools/cisco.svg", w: 499, h: 272 },
  oracle: { t: "Oracle", src: "/images/tools/oracle.svg", w: 534, h: 345 },
  docker: { t: "Docker", src: "/images/tools/docker.svg", w: 543, h: 349 },
  espressif: { t: "Espressif ESP32", src: "/images/tools/espressif.svg", w: 512, h: 512 },
};

// Étiquette de compétence (identique en français et en anglais) -> logos
const MAP = {"Kali Linux": ["kali"], "OWASP ZAP": ["zap"], "WebGoat": ["owasp"], "Wireshark": ["wireshark"], "Cisco Packet Tracer": ["cisco"], "Python": ["python"], "HTML/CSS": ["html", "css"], "JavaScript": ["js"], "Git/GitHub": ["git", "github"], "Windows 10/11": ["windows"], "OWASP Top 10": ["owasp"], "Linux": ["linux"], "Windows Server": ["windows"], "SQL/MySQL": ["mysql"], "PHP": ["php"], "TypeScript": ["ts"], "Pandas": ["pandas"], "Microsoft Azure": ["azure"], "AWS": ["aws"], "Oracle Cloud (OCI)": ["oracle"], "Docker": ["docker"], "IoT · ESP32": ["espressif"]};

export const toolIcons = (label) => (MAP[label] || []).map((k) => T[k]);

// Logo d'un outil par sa clé (pages de réalisations)
export const toolIcon = (key) => T[key];
