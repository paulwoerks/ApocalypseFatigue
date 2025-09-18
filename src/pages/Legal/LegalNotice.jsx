import ContentWrapper from '@/components/ContentWrapper/ContentWrapper.jsx';
import Accordion from '@/components/Accordion/Accordion.jsx';
import AccordionItem from '@/components/Accordion/AccordionItem.jsx';
import { useLanguage } from "@/app/LanguageContext.jsx";
import './Legal.css';

export default function LegalNotice() {
  const { t } = useLanguage();

  return (
    <ContentWrapper size="small" className="legalnotice" as="div">
      <h1>{t("nav.legalnotice")}</h1>
      <p>{t("legalnotice.paragraph")}</p>

      <h2>{t("legalnotice.disclaimer")}</h2>
      <Accordion>
        <AccordionItem
          headline={t("legalnotice.items.1.title")}
          content={t("legalnotice.items.1.body")}
        />
        <AccordionItem
          headline={t("legalnotice.items.2.title")}
          content={t("legalnotice.items.2.body")}
        />
        <AccordionItem
          headline={t("legalnotice.items.3.title")}
          content={t("legalnotice.items.3.body")}
        />
        <AccordionItem
          headline={t("legalnotice.items.4.title")}
          content={t("legalnotice.items.4.body")}
        />
      </Accordion>

      <div className="info">
        <div className="info-header">
          <h3>{t("legalnotice.responsible")}:</h3>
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