import { Fragment } from "react";
import Scramble from "@/components/Scramble";

// Apparition au scroll, en CSS : l'élément porte data-reveal, _app.js ajoute data-in
// quand il entre à l'écran. Sans JavaScript, tout reste visible (classe .js absente).
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = as === "li" ? "li" : "div";
  return (
    <Tag data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}

// Titre cinétique : les mots passent du flou au net l'un après l'autre,
// puis un surligneur Azur passe sous le dernier mot.
export function KineticTitle({ text, as = "h2", className = "h2", markClass = "bg-accent/20", mark = true }) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={className} data-reveal="kinetic" style={{ "--n": words.length }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => {
          const last = mark && i === words.length - 1;
          return (
            <Fragment key={i}>
              <span className={`kw inline-block ${last ? "relative isolate" : ""}`} style={{ "--i": i }}>
                {last && <span className={`km absolute inset-x-[-0.08em] bottom-[0.04em] -z-10 h-[0.4em] origin-left rounded-[3px] ${markClass}`} />}
                {w}
              </span>
              {i < words.length - 1 && " "}
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}

export function SectionHeader({ s }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4 flex items-center gap-2">
        <span className="text-ink/60">[{s.index}]</span>
        <span aria-hidden className="text-ink/60">//</span>
        <Scramble text={s.eyebrow} />
        <span aria-hidden className="inline-block h-3 w-1.5 animate-blink bg-link" />
      </p>
      <KineticTitle text={s.title} />
      {s.intro && <p className="mt-4 text-ink/70">{s.intro}</p>}
    </Reveal>
  );
}
