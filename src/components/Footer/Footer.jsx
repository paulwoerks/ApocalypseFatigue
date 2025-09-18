import { Link } from 'react-router-dom';
import { Routes } from '@/app/routes.js';
import { useLanguage } from "@/app/LanguageContext.jsx";
import Icon from '@/components/Icon.jsx';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer>
      <div className="footer-inner">
        <span className="footer-credit"><Link to="https://www.google.com/maps/search/?api=1&query=Große+Bleichen+21,+Hamburg">
        FABRIC - Future Fashion Lab<br/>Große Bleichen 21, 20354 Hamburg</Link></span>
        <div className="footer-socials">
        </div>
        <div className="footer-links">
        <Link to={Routes.LEGALNOTICE}>{t("nav.legalnotice")}</Link>
<Link to={Routes.PRIVACY}>{t("nav.privacy")}</Link>
        </div>
      </div>
    </footer>
  )
}