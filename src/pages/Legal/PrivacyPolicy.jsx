import ContentWrapper from '@/components/ContentWrapper/ContentWrapper.jsx';
import Accordion from '@/components/Accordion/Accordion.jsx';
import AccordionItem from '@/components/Accordion/AccordionItem.jsx';
import { useLanguage } from "@/app/LanguageContext.jsx";
import './Legal.css';

export default function LegalNotice() {
  const { t } = useLanguage();

  return (
    <ContentWrapper size="small" className="privacypolicy" as="div">
        <h1>{t("privacy.headline")}</h1>
        <p>{t("privacy.paragraph")}</p>
        <h2>{t("privacy.disclaimer")}</h2>
      <Accordion>
        <AccordionItem
    headline={t("privacy.items.1.title")}
    content={t("privacy.items.1.body")}
  />
  <AccordionItem
    headline={t("privacy.items.2.title")}
    content={t("privacy.items.2.body")}
  />
  <AccordionItem
    headline={t("privacy.items.3.title")}
    content={t("privacy.items.3.body")}
  />
  <AccordionItem
    headline={t("privacy.items.4.title")}
    content={t("privacy.items.4.body")}
  />
  <AccordionItem
    headline={t("privacy.items.5.title")}
    content={t("privacy.items.5.body")}
  />
  <AccordionItem
    headline={t("privacy.items.6.title")}
    content={t("privacy.items.6.body")}
  />
      </Accordion>

      <div className="info">
        <div className="info-header">
          <h3>{t("privacy.responsible")}:</h3>
        </div>
        <div className="info-body">
          <p>
                        Bea Brücker<br/>Wülpensand 18<br/>D-22559 Hamburg<br/>
            <a href="mailto:bruecker.bea@gmail.com">bruecker.bea(at)gmail.com</a>
          </p>
        </div>
      </div>
            <br/><br/><br/><br/><br/>
    </ContentWrapper>
  );
}