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
                  <h2>Fatigue in nature</h2>
                  <h3>Corals and their Symbiotic Relationship with Zooxanthellae</h3>
                  <p>
                    The symbiotic relationship between reef-building corals and microscopic algae (zooxanthellae) is one of the most vital yet fragile partnerships in the Earth’s ocean. The German mycologist Heinrich Anton de Bary first defined symbiosis as “the coexistence of dissimilar organisms”. By this definition, corals and zooxanthellae represent a prime example of mutualistic symbiosis, in which both species rely on each other’s life cycles for survival.
<br/><br/>
Zooxanthellae are single-celled dinoflagellates that inhabit the tissues of corals and other marine organisms. Through photosynthesis, they convert sunlight into organic compounds such as glucose, which are transferred to their coral hosts. This exchange fuels coral growth, enabling the construction of massive reef systems that support biodiversity. In exchange, corals provide
                  </p>
        </div>
        <div className="l-grid-item">
                              <p>
                    Even small increases in ocean temperature can destabilize their relationship with zooxanthellae. Under heat stress, algal symbionts produce excess reactive oxygen species (ROS), which damage coral tissues. To prevent further cellular damage, corals expel the algae as a short-term survival response, but in doing so, they lose both a primary source of nutrition and the pigments that give them their vibrant colors. The result is coral bleaching, in which the coral’s white calcium carbon-
                  </p>
        </div>
    </FullpageSection>
  );
});

export default Corals;