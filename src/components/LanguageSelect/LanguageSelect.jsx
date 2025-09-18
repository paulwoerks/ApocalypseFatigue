import { useLanguage } from "@/app/LanguageContext";
import './LanguageSelect.css';

export default function LanguageSelect() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      className="lang-toggle"
      onClick={() => setLang(lang === "de" ? "en" : "de")}
    >
      <span className={lang === "de" ? "active" : ""}>DE</span>
      <span className="divider"> / </span>
      <span className={lang === "en" ? "active" : ""}>EN</span>
    </button>
  );
}