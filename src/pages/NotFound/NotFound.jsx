import { useLanguage } from '@/app/LanguageContext';
import { Link } from 'react-router-dom';
import { Routes } from "@/app/routes.js";
import ContentWrapper from '@/components/ContentWrapper/ContentWrapper';
import Button from '@/components/Button/Button';
import CursorLight from '@/components/CursorLight/CursorLight';

import './NotFound.css';

export default function NotFound() {
  const { t } = useLanguage();

  return (
<ContentWrapper size="big" className="notfound">
  <div className="center">
    <h1>{t("notfound.headline")}<br/><span>{t("notfound.text")}</span></h1>
    <Button><Link to={Routes.HOME}>{t("notfound.button")} →</Link></Button>
  </div>

  <CursorLight />
</ContentWrapper>
  );
}