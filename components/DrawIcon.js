import { useRef } from "react";
import { m as motion, useInView } from "framer-motion";

// Icônes au trait qui se dessinent à l'apparition (esprit « dessin à la main »)
const ICONS = {
  signal: ["M12 13a1 1 0 100-2 1 1 0 000 2z", "M8.5 15.5a5 5 0 010-7M15.5 8.5a5 5 0 010 7", "M5.6 18.4a9 9 0 010-12.8M18.4 5.6a9 9 0 010 12.8"],
  medal: ["M8 3h8l-2 6h-4L8 3z", "M12 21a6 6 0 100-12 6 6 0 000 12z", "M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3 1-2z"],
  certificate: ["M4 4h16v12H4z", "M8 8h8M8 11h5", "M15 14a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM13.5 18.5L13 22l2-1 2 1-.5-3.5"],
  tool: ["M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"],
  users: ["M9 11a4 4 0 100-8 4 4 0 000 8z", "M2 21v-1a6 6 0 0112 0v1", "M16 3.5a4 4 0 010 7.5M22 21v-1a6 6 0 00-4-5.6"],
  layers: ["M12 3l9 5-9 5-9-5 9-5z", "M3 13l9 5 9-5", "M3 17.5l9 5 9-5"],
};

export default function DrawIcon({ name, size = 28, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const paths = ICONS[name] || ICONS.layers;
  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      {paths.map((d, k) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.15 + k * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}
