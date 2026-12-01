import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { homeAnchor } from "@/lib/links";
import { IconClose, IconShield } from "@/components/Icons";

// Annonce de recherche de stage, en grand format (à la manière des annonces des grands sites) :
// fenêtre centrée sur fond assombri, peu après l'arrivée. Une fois fermée (bouton, Échap,
// clic à côté ou « Continuer »), elle ne revient pas de la visite.
export default function Notice() {
  const { t, shared } = usePrefs();
  const n = t.ui.notice;
  const cv = useAssetPath(shared.cvPath);
  const photo = useAssetPath(shared.heroImage);
  const [state, setState] = useState("hidden"); // hidden → shown → leaving
  const boxRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem("notice-closed") === "1";
    } catch (e) {}
    if (closed) return;
    const timer = setTimeout(() => {
      lastFocus.current = document.activeElement;
      setState("shown");
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    try {
      sessionStorage.setItem("notice-closed", "1");
    } catch (e) {}
    setState("leaving");
    setTimeout(() => {
      setState("hidden");
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    }, 280);
  };

  // Défilement bloqué, focus dans la fenêtre, Échap pour fermer, Tab qui reste dans la fenêtre
  useEffect(() => {
    if (state !== "shown") return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    boxRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const box = document.getElementById("notice-box");
        const f = box ? [...box.querySelectorAll("a, button")] : [];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [state]);

  if (state === "hidden") return null;
  return (
    <div
      className={`notice-backdrop fixed inset-0 z-[70] flex items-end justify-center bg-night/60 p-0 backdrop-blur-sm sm:items-center sm:p-6 ${state === "leaving" ? "is-leaving" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        id="notice-box"
        ref={boxRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        className="notice-box relative grid outline-none max-h-[92vh] w-full max-w-[880px] overflow-y-auto rounded-t-2xl bg-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] sm:rounded-card md:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Bandeau visuel : même univers que le haut de page */}
        <div aria-hidden className="relative hidden overflow-hidden bg-[linear-gradient(140deg,#07152E_0%,#0A2A5C_55%,#0066CC_100%)] md:block">
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-[13px] font-medium text-white">
            <IconShield width={15} height={15} /> {n.label}
          </div>
          <img src={photo} alt="" width={717} height={1399} className="absolute bottom-0 left-1/2 h-[88%] w-auto -translate-x-1/2 drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]" />
        </div>

        <div className="p-6 sm:p-9">
          <p className="flex items-center gap-2 text-[14px] font-semibold text-ok md:hidden">
            <span aria-hidden className="h-2 w-2 rounded-full bg-ok" /> {n.label}
          </p>
          <h2 id="notice-title" className="mt-2 pr-8 text-[1.6rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[2rem] md:mt-0">
            {n.title}
          </h2>
          <p className="mt-3 text-[16px] text-ink/75">{n.text}</p>

          <p className="mt-6 text-[14px] font-semibold text-ink/60">{n.domainsTitle}</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {n.domains.map((d) => (
              <li key={d} className="rounded-md border border-ink/10 bg-soft px-3 py-2.5 text-[15px] font-medium">
                {d}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-ink/10 py-4">
            {n.facts.map((f) => (
              <div key={f.k}>
                <dt className="text-[13px] text-ink/60">{f.k}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={homeAnchor("#contact")} onClick={close} className="btn-primary">
              {n.contact}
            </a>
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {n.cv}
            </a>
            <button type="button" onClick={close} className="link ml-auto text-[15px] max-sm:ml-0">
              {n.later} <span aria-hidden className="link-arrow">→</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label={n.close}
          title={n.close}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-ink/60 transition-colors hover:bg-soft hover:text-ink md:bg-card/0"
        >
          <IconClose width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
