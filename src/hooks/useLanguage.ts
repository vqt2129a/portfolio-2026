import { useEffect, useState } from "react";

export type Language = "en" | "vi";

const STORAGE_KEY = "qt-portfolio-lang";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "en" || urlLang === "vi") return urlLang;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "vi") return saved;
  return "en";
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  return { lang, setLang };
}
