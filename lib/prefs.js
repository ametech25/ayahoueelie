import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { content, shared } from "@/data/content";

// Préférences visiteur : langue (fr/en) et thème (light/dark).
// Le thème initial est posé avant l'affichage par le script de _document.js.
const PrefsContext = createContext(null);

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
    const savedLang = read("lang");
    const browserEn = (navigator.language || "").toLowerCase().startsWith("en");
    setLang(savedLang === "en" || savedLang === "fr" ? savedLang : browserEn ? "en" : "fr");
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((l) => {
      const next = l === "fr" ? "en" : "fr";
      write("lang", next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      write("theme", next);
      return next;
    });
  }, []);

  return (
    <PrefsContext.Provider value={{ lang, theme, toggleLang, toggleTheme, t: content[lang], shared }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  return useContext(PrefsContext);
}
