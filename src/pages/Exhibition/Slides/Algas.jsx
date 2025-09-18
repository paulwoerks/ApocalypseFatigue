import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_07.webp";

const Algas = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="algas"
          size="big">
        <div className="l-grid-item">
                  <h2>Harmful Algal Blooms</h2>
                </div>
                <div className="l-grid-item">
                  <p>
                    Harmful algal blooms (HABs) often result from eutrophication, where algae like cyanobacteria or dinoflagellates multiply excessively, disrupting ecosystems. Some species produce toxins harmful to animals and humans. While natural factors like slow water circulation or high temperatures can trigger blooms, human activities—agriculture, urban wastewater, and aquaculture—are the main drivers, adding excess nutrients. Decomposition of algae reduces oxygen, creating hypoxia and killing fish and shellfish. Macroalgae cultivation can absorb excess nutrients, improve water quality, provide habitat, and act as an early warning system, helping stabilize ecosystems.
                  </p>
            </div>
    </FullpageSection>
  );
});

export default Algas;