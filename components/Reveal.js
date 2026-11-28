import { motion } from "framer-motion";

// Apparition discrète au scroll (désactivée si l'utilisateur réduit les animations)
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = motion[as] || motion.div;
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

export function SectionHeader({ index, eyebrow, title, intro }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4">
        <span className="text-night/40">{index} —</span> {eyebrow}
      </p>
      <h2 className="h2">{title}</h2>
      {intro && <p className="mt-4 text-night/70">{intro}</p>}
    </Reveal>
  );
}
