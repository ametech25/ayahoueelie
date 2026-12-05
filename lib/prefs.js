import { flushSync } from "react-dom";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { content, shared } from "@/data/content";

// Préférences visiteur : langue (fr/en) et thème (light/dark).
// Le thème initial est posé avant l'affichage par le script de _document.js.
const PrefsContext = createContext(null);
// En anglais, le CV proposé partout (bouton, page /cv, annonce de stage) est la version anglaise.
const sharedFr = { ...shared, cvPathOther: shared.cvPathEn };
const sharedEn = { ...shared, cvPath: shared.cvPathEn, cvPathOther: shared.cvPath };

function read(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible : on garde la préférence en mémoire */
  }
}

export function PrefsProvider({ children }) {
  const [lang, setLang] = useState("fr");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Français par défaut pour tout le monde, robots de Google compris (ils naviguent en anglais) :
    // l'anglais ne s'affiche que si le visiteur l'a choisi avec le bouton, et ce choix est mémorisé.
    setLang(read("lang") === "en" ? "en" : "fr");
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Fondu enchaîné lors d'un changement de thème ou de langue (si le navigateur le permet)
  const smooth = (fn) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && document.startViewTransition) document.startViewTransition(() => flushSync(fn));
    else fn();
  };

  const toggleLang = useCallback(() => {
    smooth(() =>
      setLang((l) => {
        const next = l === "fr" ? "en" : "fr";
        write("lang", next);
        return next;
      })
    );
  }, []);

  const toggleTheme = useCallback(() => {
    smooth(() =>
      setTheme((t) => {
        const next = t === "dark" ? "light" : "dark";
        document.documentElement.classList.toggle("dark", next === "dark");
        write("theme", next);
        return next;
      })
    );
  }, []);

  return (
    <PrefsContext.Provider value={{ lang, theme, toggleLang, toggleTheme, t: content[lang], shared: lang === "en" ? sharedEn : sharedFr }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  return useContext(PrefsContext);
}
