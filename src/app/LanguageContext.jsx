import { createContext, useContext, useState } from "react";
import de from "../locales/de.json";
import en from "../locales/en.json";

const translations = { en, de };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const t = (key) => {
    const parts = key.split(".");
    let value = translations[lang];
    for (const part of parts) {
      value = value?.[part];
    }
    return value || key; // Fallback: key anzeigen, wenn nicht gefunden
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}