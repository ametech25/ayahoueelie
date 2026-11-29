import { Fragment } from "react";
import { motion } from "framer-motion";
import Scramble from "@/components/Scramble";

const EASE = [0.22, 1, 0.36, 1];

// Apparition discrète au scroll (réduite si l'utilisateur limite les animations)
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

const word = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.65, ease: EASE } },
};
const marker = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, delay: 0.45, ease: EASE } },
};

// Titre cinétique : les mots passent du flou au net l'un après l'autre,
// puis un surligneur Azur passe sous le dernier mot.
export function KineticTitle({ text, as = "h2", className = "h2", markClass = "bg-accent/20", mark = true }) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        transition={{ staggerChildren: 0.07 }}
      >
        {words.map((w, i) => {
          const last = mark && i === words.length - 1;
          return (
            <Fragment key={i}>
              <motion.span variants={word} className={`inline-block ${last ? "relative isolate" : ""}`}>
                {last && (
                  <motion.span
                    variants={marker}
                    className={`absolute inset-x-[-0.08em] bottom-[0.04em] -z-10 h-[0.4em] origin-left rounded-[3px] ${markClass}`}
                  />
                )}
                {w}
              </motion.span>
              {i < words.length - 1 && " "}
            </Fragment>
          );
        })}
      </motion.span>
    </Tag>
  );
}

export function SectionHeader({ s }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4 flex items-center gap-2">
        <span className="text-ink/40">[{s.index}]</span>
        <span className="text-ink/30">//</span>
        <Scramble text={s.eyebrow} />
        <span aria-hidden className="inline-block h-3 w-1.5 animate-blink bg-link" />
      </p>
      <KineticTitle text={s.title} />
      {s.intro && <p className="mt-4 text-ink/70">{s.intro}</p>}
    </Reveal>
  );
}
