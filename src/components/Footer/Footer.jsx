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
        <span className="footer-credit">© Website by Paul Woerner {new Date().getFullYear()}</span>
        <div className="footer-socials">
        <a href="https://github.com/paulwoerks"
        aria-label="GitHub"
        target="_blank"
        rel="noopener noreferrer">
          <Icon name="github" />
        </a>

        <a href="https://linkedin.com/in/paul-woerner-470b6b202"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer">
          <Icon name="linkedin" />
        </a>
        <Link to={Routes.CONTACT}>
        <Icon name="contact" />
        </Link>
        </div>
        <div className="footer-links">
        <Link to={Routes.LEGALNOTICE}>{t("nav.legalnotice")}</Link>
<Link to={Routes.PRIVACY}>{t("nav.privacy")}</Link>
        </div>
      </div>
    </footer>
  )
}