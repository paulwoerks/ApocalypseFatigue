import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_06.webp";

const Corals = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="corals"
          size="big">
        <div className="l-grid-item">
                  <h2>Marine Life under Stress</h2>
                  <h3>Corals and their Symbiotic Relationship with Zooxanthellae</h3>
                  <p>
                    The symbiotic relationship between reef-building corals and microscopic algae (zooxanthellae) is one of the most vital yet fragile partnerships in the ocean. The German mycologist Heinrich Anton de Bary first defined symbiosis as “the coexistence of dissimilar organisms.” Corals and zooxanthellae exemplify mutualistic symbiosis, in which both partners depend on each other for survival. Zooxanthellae are single-celled dinoflagellates that live within coral tissues. Through photosynthesis, they convert sunlight into organic compounds such as glucose and release oxygen, which sustain their coral hosts. This exchange fuels coral growth and enables the formation of massive reef systems that support extraordinary biodiversity. In return, corals provide the algae with shelter and access to metabolic by-products like carbon dioxide and nitrogen, which serve as nutrients.
                  </p>
        </div>
        <div className="l-grid-item">
                              <p>
Even slight increases in ocean temperature can disrupt this partnership. Heat stress causes zooxanthellae to produce excess reactive oxygen species (ROS), which damage coral tissues. To limit further harm, corals expel their symbionts: a short-term survival strategy that deprives them of food, oxygen, and pigmentation. The coral’s white calcium carbonate skeleton then becomes visible, a process known as coral bleaching. The breakdown of coral symbiosis has far-reaching consequences. Bleached reefs show reduced growth and reproduction, shifts in community structure, and declines in biodiversity, threatening the many species that depend on corals for habitat. For humans, these losses translate into risks to food security, fisheries, tourism, and coastal protection, since reefs act as natural breakwaters against erosion and storm surges. The decline of coral reefs thus endangers both marine ecosystems and human well-being worldwide.
                  </p>
        </div>
    </FullpageSection>
  );
});

export default Corals;