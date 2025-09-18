import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_01.webp";
import { useLanguage } from "@/app/LanguageContext.jsx";
import "./Intro.css";

const Intro = forwardRef((props, ref) => {
    const { t } = useLanguage();
  return (
    <FullpageSection
      ref={ref}
      backgroundImage={bg}
      gridSize="1"
      className="intro"
      size="big"
    >
        <h1>
          <span>Bea Brücker</span>
          Apocalypse<br/>Fatigue
        </h1>
        <div className="l-grid--3">
          <a href="https://www.eventbrite.de/e/vernissage-bea-brucker-apocalypse-fatigue-erschopfung-tickets-1557385585209?aff=odcleoeventsincollection"
          className="l-grid-item--bottom">
            <h3>{t("exhibition.opening")} →</h3>
            <p>
              26.09.2025
              <br/>{t("exhibition.friday")}
              <br />10:00 - 18:00
            </p>
          </a>
          <a href="https://www.eventbrite.de/cc/bea-brucker-apocalypse-fatigue-erschopfung-4518003"
            className="l-grid-item--bottom" >
            <h3>{t("exhibition.exhibition")} →</h3>
            <p>
              27.09. – 17.10. 2025
              <br />
              Mo. – Fr.: 10:00 - 20:00
              <br /> Sa: 10:00 – 18:00
            </p>
          </a>

          <a href="https://www.google.com/maps/search/?api=1&query=Große+Bleichen+21,+Hamburg" target="_blank" rel="noopener noreferrer" className="l-grid-item--bottom">
            <h3>Location →</h3>
            <p>
              FABRIC, Future Fashion Lab
              <br />
              Große Bleichen 21
              <br />
              D-20354 Hamburg
            </p>
            </a>
        </div>
    </FullpageSection>
  );
});

export default Intro;