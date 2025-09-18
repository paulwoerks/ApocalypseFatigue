import { Link } from 'react-router-dom';
import { Routes } from '@/app/routes.js';
import BurgerMenu from '../BurgerMenu/BurgerMenu.jsx';
import FullscreenMenu from '../BurgerMenu/FullscreenMenu.jsx';
import { useLanguage } from "@/app/LanguageContext.jsx";
import { useState } from 'react';
import { createPortal } from "react-dom";
import './Navbar.css';

export default function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: Routes.EXHIBITION, label: t("nav.exhibition") },
    { to: Routes.TICKETS, label: t("nav.cta")},
    { to: Routes.CONTACT, label: t("nav.contact") },
  ];

  return (
    <nav>
      <div className="contact-link">
        <Link to={Routes.CONTACT}>{t("nav.cta")}</Link>
      </div>

      {/* BurgerMenu nutzt jetzt nur noch Props */}
      <BurgerMenu isOpen={menuOpen} onClick={setMenuOpen} />

      {/* FullscreenMenu ebenfalls synchronisiert */}
      {createPortal(
        <FullscreenMenu
          links={links}
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
        />,
        document.body
      )}
    </nav>
  );
}