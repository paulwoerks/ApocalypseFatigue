import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_01.webp";
import { useLanguage } from "@/app/LanguageContext.jsx";
import { Link } from "react-router-dom";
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
          <div className="l-grid-item--bottom">
            <h3>Vernissage</h3>
            <p>
              26.09.2025
              <br/>10 - 18 Uhr<br/>
                                        <Link 
              to="https://www.eventbrite.de/e/vernissage-bea-brucker-apocalypse-fatigue-erschopfung-tickets-1557385585209?aff=odcleoeventsincollection">
                Tickets →
                </Link>
                          </p>
          </div>
          <div
            className="l-grid-item--bottom" >
            <h3>{t("exhibition.exhibition")}</h3>
            <p>
              27.09. – 17.10.2025
              <br />
              Mo. – Fr. 10 - 20 Uhr
              <br /> Sa. 10 – 18 Uhr
            </p>
          </div>

          <div className="l-grid-item--bottom">
            <h3>Workshop</h3>
            <p>
              04.10.2025
              <br />
              10 - 18 Uhr
              <br />
                                                      <Link 
              to="https://www.eventbrite.de/e/biodesign-workshop-bea-brucker-apocalypse-fatigueerschopfung-tickets-1557397490819?aff=odcleoeventsincollection">
                Tickets →
                </Link>
            </p>
            </div>
        </div>
    </FullpageSection>
  );
});

export default Intro;