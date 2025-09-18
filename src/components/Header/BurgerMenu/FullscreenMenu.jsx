import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/app/LanguageContext";
import WrapperContent from "@/components/ContentWrapper/ContentWrapper.jsx";
import "./FullscreenMenu.css";

export default function FullscreenMenu({ links, isOpen, onClose }) {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location]);

  if (!isOpen) return null;

  return (
    <div className="fullscreen-menu">
    <WrapperContent size="small" className="fullscreen-menu-content">
      <div className="fullscreen-menu-left">
        <h2>{t('nav.menu')}</h2>
      </div>
      <div className="fullscreen-menu-right">
        <ul>
  {links.map((link) => (
    <li key={link.to}>
      <Link to={link.to} onClick={onClose}>
        <h3>{link.label}</h3>
        <h3 className="menu-icon">↗</h3>
      </Link>
    </li>
  ))}
</ul>
      </div>
    </WrapperContent>
    </div>
  );
}