import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import Scramble from "@/components/Scramble";

// Entrée institutionnelle : connexion sécurisée → vérification d'identité (photo + nom)
// → accès autorisé → l'écran se lève sur le site. Une fois par session, désactivée
// si l'utilisateur réduit les animations (voir le script de _document.js).
export default function Intro() {
  const { t, shared } = usePrefs();
  const i = t.hero.intro;
  const photo = useAssetPath(shared.profileImage);
  const [phase, setPhase] = useState(0); // 0 boot · 1 vérification · 2 accès · 3 sortie · 4 fini

  const finish = useCallback(() => {
    setPhase(4);
    const html = document.documentElement;
    html.style.overflow = "";
    html.dataset.intro = "skip";
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* stockage indisponible */
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "skip") {
      setPhase(4);
      return;
    }
    html.style.overflow = "hidden";
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1300),
      setTimeout(() => setPhase(3), 1800),
    ];
    const onKey = (e) => e.key === "Escape" && setPhase(3);
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
    };
  }, []);

  if (phase === 4) return null;
  const fullName = `${shared.lastName} ${shared.firstName}`.toUpperCase();
  const status = phase === 0 ? i.boot : phase === 1 ? i.verify : i.granted;

  return (
    <AnimatePresence onExitComplete={finish}>
      {phase < 3 && (
        <motion.div
          key="intro"
          className="intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#040D1D] text-white"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setPhase(3)}
          role="dialog"
          aria-label={fullName}
        >
          {/* Décor : grille et halo */}
          <div aria-hidden className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgb(102_178_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(102_178_255/0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
          <div aria-hidden className="absolute h-[620px] w-[620px] rounded-full bg-azur/15 blur-[120px]" />
          {/* Ligne de balayage horizontale */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-azur-light to-transparent"
            initial={{ top: "0%", opacity: 0 }}
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />

          <button
            type="button"
            onClick={() => setPhase(3)}
            className="absolute right-5 top-5 rounded-full border border-white/15 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-white/60 transition-colors hover:border-azur-light hover:text-white"
          >
            {i.skip}
          </button>

          {/* Cadre photo avec repères de visée */}
          <motion.div
            className="relative h-[230px] w-[184px] sm:h-[270px] sm:w-[216px]"
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <motion.img
                src={photo}
                alt=""
                className="h-full w-full object-cover object-top"
                initial={{ filter: "grayscale(1) blur(6px)", opacity: 0.55 }}
                animate={phase >= 1 ? { filter: "grayscale(0) blur(0px)", opacity: 1 } : {}}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              {phase === 1 && (
                <motion.div
                  aria-hidden
                  className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-azur-light/35 to-transparent"
                  initial={{ top: "-20%" }}
                  animate={{ top: "110%" }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                />
              )}
            </div>
            {["left-[-10px] top-[-10px] border-l-2 border-t-2", "right-[-10px] top-[-10px] border-r-2 border-t-2", "left-[-10px] bottom-[-10px] border-l-2 border-b-2", "right-[-10px] bottom-[-10px] border-r-2 border-b-2"].map((c, k) => (
              <motion.span
                key={c}
                aria-hidden
                className={`absolute h-7 w-7 rounded-[4px] ${c} ${phase >= 2 ? "border-[#4AC882]" : "border-azur-light"} transition-colors duration-300`}
                initial={{ opacity: 0, scale: 1.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + k * 0.08, duration: 0.45 }}
              />
            ))}
          </motion.div>

          {/* Nom et rôle */}
          <div className="relative mt-10 min-h-[92px] px-6 text-center">
            {phase >= 1 && (
              <>
                <p className="font-display text-[1.35rem] font-bold tracking-tight sm:text-4xl">
                  <Scramble text={shared.lastName.toUpperCase()} trigger="load" duration={800} />{" "}
                  <span className="max-sm:block">
                    <Scramble text={shared.firstName.toUpperCase()} trigger="load" duration={800} />
                  </span>
                </p>
                <motion.p
                  className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-azur-light sm:text-[12px]"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  {i.role}
                </motion.p>
              </>
            )}
          </div>

          {/* Statut de connexion */}
          <div className="relative mt-10 w-[min(360px,80vw)] font-mono text-[12px] uppercase tracking-[0.14em]">
            <div className="flex items-center justify-between">
              <span className={phase >= 2 ? "text-[#4AC882]" : "text-white/60"}>
                {phase >= 2 ? "✓" : "▸"} {status}
                {phase < 2 && <span className="animate-blink">_</span>}
              </span>
              <span className="text-white/55">{phase >= 2 ? "100%" : phase === 1 ? "64%" : "18%"}</span>
            </div>
            <div className="mt-2 h-[2px] overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full ${phase >= 2 ? "bg-[#4AC882]" : "bg-azur-light"}`}
                initial={{ width: "0%" }}
                animate={{ width: phase >= 2 ? "100%" : phase === 1 ? "64%" : "18%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
