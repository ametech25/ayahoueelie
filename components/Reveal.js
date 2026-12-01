// Apparition discrète au défilement, en CSS : l'élément porte data-reveal, _app.js ajoute
// data-in quand il entre à l'écran. Sans JavaScript, tout reste visible (classe .js absente).
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = as === "li" ? "li" : "div";
  return (
    <Tag data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}

// En-tête de section : petit intitulé, titre, phrase d'introduction
export function SectionHeader({ s }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="stagger">
        <p className="eyebrow mb-3">{s.eyebrow}</p>
        <h2 className="h2">{s.title}</h2>
        {s.intro && <p className="mt-4 text-[18px] text-ink/70">{s.intro}</p>}
      </div>
    </Reveal>
  );
}
