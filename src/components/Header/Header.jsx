import { Link, useLocation } from "react-router-dom";
import Icon from "../Icon.jsx";
import Navbar from "./Navbar/Navbar.jsx";
import { Routes, PageTitles } from "@/app/routes.js";
import { useLanguage } from "@/app/LanguageContext.jsx";
import './Header.css';

export default function Header() {
  const location = useLocation();
  const { t } = useLanguage();
  const titles = PageTitles(t);
  const currentTitle = titles[location.pathname] || "";

  return (
    <header>
      <Link className="logo" to={Routes.HOME}>
        <Icon name="logo" className="logo"/>
      </Link>

      <div className="header-title">{currentTitle} ↗</div>

      <div className="nav-wrapper">
        <Navbar />
      </div>
    </header>
  );
}