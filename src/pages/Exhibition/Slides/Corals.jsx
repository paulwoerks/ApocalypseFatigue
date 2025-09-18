import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_06.webp";

const Corals = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="0"
          className="corals"
          size="big">
        <h2>Marine Life under Stress</h2>
                  <h3>Corals and their Symbiotic Relationship with Zooxanthellae</h3>
                  <p>
                    Reef-building corals and microscopic algae (zooxanthellae) form a vital mutualistic symbiosis. Zooxanthellae live in coral tissues, photosynthesize sunlight into glucose and oxygen, fueling coral growth and reef formation. Corals provide shelter and nutrients like carbon dioxide and nitrogen. Slight ocean warming disrupts this partnership: heat stress triggers reactive oxygen species, causing corals to expel zooxanthellae, leading to bleaching. Bleached reefs experience reduced growth, biodiversity loss, and altered ecosystems, threatening marine species and human benefits like food security, fisheries, tourism, and coastal protection.
                  </p>
    </FullpageSection>
  );
});

export default Corals;