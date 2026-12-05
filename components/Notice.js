import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { useAssetPath } from "@/hooks/useAssetPath";
import { homeAnchor } from "@/lib/links";
import { IconClose } from "@/components/Icons";

// Annonce de recherche de stage, sobre et compacte : fenêtre centrée sur fond assombri,
// peu après l'arrivée, avec le portrait (bandeau en haut sur mobile). Une fois fermée (bouton, Échap,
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
      className={`notice-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-night/65 p-4 backdrop-blur-sm sm:p-6 ${state === "leaving" ? "is-leaving" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        id="notice-box"
        ref={boxRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        className="notice-box relative grid max-h-[calc(100dvh-2rem)] w-full max-w-[760px] overflow-y-auto rounded-[4px] bg-[linear-gradient(195deg,#0066CC_0%,#0A2A5C_38%,#07152E_72%)] text-white shadow-[0_24px_64px_-12px_rgba(0,0,0,0.6)] outline-none ring-1 ring-white/10 sm:grid-cols-[1.45fr_1fr] sm:bg-[linear-gradient(115deg,#07152E_0%,#0A2A5C_55%,#0066CC_100%)]"
      >
        {/* Portrait : bandeau en haut sur mobile, colonne de droite sur ordinateur */}
        <div aria-hidden className="relative h-[min(200px,24vh)] overflow-hidden sm:order-2 max-sm:[@media(max-height:700px)]:h-[125px] sm:h-auto sm:min-h-[380px]">
          <img
            src={photo}
            alt=""
            width={717}
            height={1399}
            className="notice-photo absolute left-1/2 top-6 h-[440px] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_16px_32px_rgba(0,0,0,0.35)] sm:top-9 sm:h-[155%]"
          />
        </div>

        <div className="flex flex-col justify-center px-6 pb-6 pt-5 sm:order-1 sm:p-9">
          <p className="flex items-center gap-2 text-[14px] font-medium text-[#7EE2A8]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#7EE2A8]" /> {n.label}
          </p>
          <h2 id="notice-title" className="mt-3 pr-6 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-[1.9rem]">
            {/* « 3-month » ne doit pas se couper en fin de ligne */}
            {n.title.split(/(\d+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
          </h2>
          <p className="mt-2 text-[16px] text-white/80">{n.when}</p>

          <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {n.domains.map((d) => (
              <li key={d} className="rounded-[3px] border border-white/25 bg-white/[0.07] px-2.5 py-1 text-[14px] font-medium">
                {d}
              </li>
            ))}
          </ul>
          {n.open && <p className="mt-3 text-[14px] text-white/75">{n.open}</p>}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:flex">
            <a href={homeAnchor("#contact")} onClick={close} className="btn rounded-[4px] bg-white px-4 text-night hover:bg-azur-pale">
              {n.contact}
            </a>
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn rounded-[4px] border border-white/40 px-4 text-white hover:border-white hover:bg-white/10">
              {n.cv}
            </a>
          </div>

          <p className="mt-5 border-t border-white/15 pt-4 text-[13px] text-white/65 sm:mt-6">{n.who}</p>
        </div>

        {/* z-10 : sur ordinateur, la colonne du portrait (sm:order-2) est peinte après la croix et la recouvrait */}
        <button
          type="button"
          onClick={close}
          aria-label={n.close}
          title={n.close}
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <IconClose width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
