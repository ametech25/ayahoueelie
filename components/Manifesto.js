import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePrefs } from "@/lib/prefs";

// Manifeste : les mots s'allument au fil du scroll (texte « surligné » comme dans un livre),
// puis la signature se dessine à la main.
function Word({ word, progress, range, marked }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const mark = useTransform(progress, [range[1], Math.min(1, range[1] + 0.08)], [0, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      {marked && (
        <motion.span
          aria-hidden
          style={{ scaleX: mark }}
          className="absolute inset-x-[-0.12em] bottom-[0.08em] top-[0.42em] -z-0 origin-left rounded-[3px] bg-accent/25"
        />
      )}
      <motion.span style={{ opacity }} className="relative">
        {word}
      </motion.span>
    </span>
  );
}

function Signature({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  return (
    <svg ref={ref} viewBox="0 0 320 120" className="h-20 w-auto sm:h-24" aria-label={text} role="img">
      <motion.text
        x="6"
        y="88"
        className="font-signature"
        fontSize="96"
        fill="none"
        stroke="rgb(var(--accent))"
        strokeWidth="1.4"
        strokeDasharray="900"
        initial={{ strokeDashoffset: 900 }}
        animate={inView ? { strokeDashoffset: 0 } : {}}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      >
        {text}
      </motion.text>
      <motion.text
        x="6"
        y="88"
        className="font-signature"
        fontSize="96"
        fill="rgb(var(--accent))"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        {text}
      </motion.text>
      <motion.path
        d="M8 104 C 90 96, 180 110, 300 98"
        fill="none"
        stroke="rgb(var(--accent))"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ delay: 1.9, duration: 0.7, ease: "easeOut" }}
      />
    </svg>
  );
}

export default function Manifesto() {
  const { t, shared } = usePrefs();
  const m = t.manifesto;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = m.text.split(" ");
  const n = words.length;

  return (
    <section ref={ref} aria-label={m.caption} className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-3xl" />
      <div className="container-site relative">
        <p className="eyebrow mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-link/50" />
          {m.caption}
        </p>
        <blockquote className="max-w-4xl font-display text-[1.7rem] font-semibold leading-[1.3] tracking-tight sm:text-[2.6rem]">
          <span className="sr-only">{m.text}</span>
          <span aria-hidden>
            {words.map((w, k) => (
              <Word key={k} word={w} progress={scrollYProgress} range={[(k / n) * 0.85, ((k + 1) / n) * 0.85]} marked={m.highlight.includes(w)} />
            ))}
          </span>
        </blockquote>
        <div className="mt-10 flex flex-wrap items-end gap-x-6 gap-y-2">
          <Signature text={m.signature} />
          <p className="pb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink/55">
            {shared.firstName} {shared.lastName}
          </p>
        </div>
      </div>
    </section>
  );
}
