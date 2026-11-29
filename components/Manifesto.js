import { useRef } from "react";
import { m as motion, useInView, useScroll, useTransform } from "framer-motion";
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

// « Élie » en Great Vibes, vectorisé une fois pour toutes : pas de police à charger
const SIGNATURE_PATH =
  "M37.29 93.66Q27.31 93.66 20.83 90.88Q14.35 88.09 11.23 83.58Q8.11 79.07 8.11 73.98Q8.11 68.22 11.08 63.52Q14.06 58.81 18.91 55.36Q23.76 51.90 29.61 49.88Q35.47 47.87 41.13 47.58Q36.14 45.76 33.02 42.54Q29.90 39.32 29.90 35.48Q29.90 31.55 32.35 27.95Q34.8 24.35 38.92 21.32Q43.05 18.30 48.28 16.09Q53.52 13.88 59.18 12.68Q64.84 11.48 70.12 11.48Q78.67 11.48 83.75 14.36Q88.84 17.24 88.84 21.76Q88.84 25.88 84.38 29.91Q79.92 33.95 72.04 35.68Q70.51 35.96 70.03 35.96Q68.97 35.96 68.97 35.10Q68.97 34.81 69.31 34.67Q69.64 34.52 70.8 34.14Q76.46 32.22 79.82 28.72Q83.18 25.21 83.18 21.28Q83.18 17.92 79.96 15.85Q76.75 13.79 70.32 13.79Q64.56 13.79 58.70 15.42Q52.84 17.05 47.95 20.03Q43.05 23.00 40.08 26.84Q37.10 30.68 37.10 35.19Q37.10 38.46 39.02 40.48Q40.94 42.49 43.92 43.69Q46.89 44.89 50.11 45.61Q53.32 46.33 56.01 47.19Q56.97 47.48 57.26 47.96Q57.55 48.44 57.55 48.92Q57.55 50.17 56.16 51.04Q54.76 51.90 52.27 51.90Q50.73 51.90 48.86 51.85Q46.99 51.80 44.88 51.80Q41.90 51.80 38.59 52.09Q35.28 52.38 31.34 53.63Q26.35 55.16 22.65 58.43Q18.96 61.69 16.94 65.63Q14.92 69.56 14.92 73.40Q14.92 78.4 17.23 82.43Q19.53 86.46 24.52 88.81Q29.52 91.16 37.68 91.16Q45.16 91.16 52.17 89.24Q59.18 87.32 65.13 84.30Q71.08 81.28 75.31 78.01Q78.76 75.23 80.92 72.35Q83.08 69.47 83.08 67.36Q83.08 64.67 79.34 64.09Q78.38 64.0 78.38 63.51Q78.38 62.75 79.72 62.75Q82.51 62.75 84.67 64.62Q86.83 66.49 86.83 69.28Q86.83 74.75 79.05 80.8Q74.35 84.54 67.58 87.42Q60.81 90.30 52.99 91.98Q45.16 93.66 37.29 93.66ZM72.33 6.01Q71.66 5.82 71.13 5.58Q70.60 5.34 70.60 4.67Q74.35 2.17 78.19 -0.80Q82.03 -3.77 85.48 -6.65Q86.25 -6.65 86.97 -5.79Q87.69 -4.92 87.50 -2.52Q86.54 -1.85 84.48 -0.60Q82.41 0.64 80.01 1.93Q77.61 3.23 75.55 4.33Q73.48 5.43 72.33 6.01ZM94.8 88.28Q91.24 88.28 89.56 86.12Q87.88 83.96 87.88 80.99Q87.88 77.92 88.75 74.65Q89.61 71.39 90.28 69.18Q91.82 63.80 94.17 57.71Q96.52 51.61 99.35 45.71Q102.19 39.80 104.97 35.10Q107.18 31.36 109.72 29.48Q112.27 27.61 114.19 27.61Q115.72 27.61 116.63 28.72Q117.55 29.82 117.55 32.03Q117.55 33.56 117.02 35.68Q116.49 37.79 115.24 40.48Q111.88 47.96 107.23 55.45Q102.57 62.94 95.47 69.47Q94.32 72.16 93.55 75.23Q92.78 78.30 92.78 80.22Q92.78 86.17 96.81 86.17Q99.88 86.17 103.63 81.71Q107.37 77.24 110.73 69.47Q111.12 69.47 111.50 69.61Q111.88 69.75 111.88 70.33Q110.83 72.92 109.24 76.04Q107.66 79.16 105.6 81.95Q103.53 84.73 100.84 86.51Q98.16 88.28 94.8 88.28ZM96.24 66.4Q99.69 62.84 102.96 58.19Q106.22 53.53 109.05 48.49Q111.88 43.45 113.80 38.94Q114.47 37.50 114.91 35.77Q115.34 34.04 115.34 32.89Q115.34 31.55 114.67 31.55Q114.28 31.55 113.52 32.27Q112.75 32.99 111.50 34.72Q109.67 37.12 107.52 41.24Q105.36 45.37 103.15 50.08Q100.94 54.78 99.11 59.15Q97.29 63.51 96.24 66.4ZM113.42 88.0Q109.87 88.0 108.43 85.93Q106.99 83.87 106.99 81.18Q106.99 79.74 107.32 78.25Q107.66 76.76 108.14 75.52L114.57 59.10Q114.86 58.33 114.86 57.76Q114.86 56.8 114.38 56.08Q113.90 55.36 113.71 55.07L118.99 54.88Q120.43 54.78 121.05 55.21Q121.68 55.64 121.68 56.22Q121.68 56.8 121.00 58.33Q120.04 60.64 118.41 64.09Q116.78 67.55 115.2 71.19Q113.61 74.84 112.51 78.01Q111.40 81.18 111.40 82.91Q111.40 84.16 112.03 85.02Q112.65 85.88 114.19 85.88Q116.20 85.88 118.17 84.30Q120.14 82.72 121.87 80.22Q123.6 77.72 125.08 74.84Q126.57 71.96 127.63 69.47Q128.78 69.47 128.78 70.33Q127.82 72.73 126.28 75.80Q124.75 78.88 122.78 81.61Q120.81 84.35 118.46 86.17Q116.11 88.0 113.42 88.0ZM121.96 48.92Q120.72 48.92 119.80 47.96Q118.89 47.00 118.89 45.66Q118.89 44.03 120.24 42.73Q121.58 41.44 123.21 41.44Q124.56 41.44 125.52 42.30Q126.48 43.16 126.48 44.51Q126.48 46.24 125.13 47.58Q123.79 48.92 121.96 48.92ZM134.54 88.38Q130.99 88.38 128.16 86.08Q125.32 83.77 125.32 79.07Q125.32 75.13 127.10 70.72Q128.88 66.30 131.80 62.41Q134.73 58.52 138.33 56.08Q141.93 53.63 145.58 53.63Q147.40 53.63 149.13 54.68Q150.86 55.74 150.86 58.33Q150.86 60.73 149.04 63.61Q147.21 66.49 143.85 68.99Q142.41 70.04 140.20 71.00Q138.0 71.96 135.79 72.59Q133.58 73.21 132.14 73.21Q131.66 74.36 131.23 76.28Q130.8 78.20 130.8 80.22Q130.8 82.62 131.76 84.54Q132.72 86.46 135.31 86.46Q138.48 86.46 141.21 84.64Q143.95 82.81 146.11 80.03Q148.27 77.24 149.80 74.36Q151.34 71.48 152.20 69.47Q153.36 69.47 153.36 70.33Q152.11 73.02 150.52 76.19Q148.94 79.36 146.78 82.09Q144.62 84.83 141.6 86.60Q138.57 88.38 134.54 88.38ZM132.81 71.48Q134.16 71.48 137.32 70.48Q140.49 69.47 143.08 67.26Q145.58 65.05 146.92 62.41Q148.27 59.77 148.27 57.95Q148.27 55.83 146.73 55.83Q145.58 55.83 143.56 57.37Q141.55 58.91 138.57 62.56Q136.75 64.86 135.12 67.55Q133.48 70.24 132.81 71.48Z";

function Signature({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  return (
    <svg ref={ref} viewBox="0 0 320 120" className="h-20 w-auto sm:h-24" aria-label={text} role="img">
      <motion.path
        d={SIGNATURE_PATH}
        fill="none"
        stroke="rgb(var(--accent))"
        strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      <motion.path
        d={SIGNATURE_PATH}
        fill="rgb(var(--accent))"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.8 }}
      />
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
          <p className="pb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink/60">
            {shared.lastName} {shared.firstName}
          </p>
        </div>
      </div>
    </section>
  );
}
