import { motion } from "framer-motion";
import Scramble from "@/components/Scramble";

// Apparition discrète au scroll (réduite si l'utilisateur limite les animations)
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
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
      <h2 className="h2">{s.title}</h2>
      {s.intro && <p className="mt-4 text-ink/70">{s.intro}</p>}
    </Reveal>
  );
}
