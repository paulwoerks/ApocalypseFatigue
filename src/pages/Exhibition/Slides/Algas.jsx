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
                  <h2>Harmful Algal Blooms, and the Role of Macroalgae in Restoring Aquatic Balance</h2>
                </div>
                <div className="l-grid-item">
                  <p>
                    Harmful algal blooms (HABs) are often a consequence of eutrophication, a hidden stressor in both fresh and marine waters. Algal bloom occurs when excessive development of certain types of microscopic algae, such as phytoplankton, cyanobacteria, or dinoflagellates disturbs the aquatic ecosystems, and produces toxins that can threaten both animal and human health (National Oceanic and Atmospheric Administration).
                    <br/><br/>
                    While natural phenomena such as sluggish water circulation, unusually high temperatures, and extreme weather events like hurricanes, floods, or droughts can trigger algal blooms, human activities are often the primary contributors. Agricultural runoff, urban wastewater, and aquaculture discharge excess nutrients into water bodies, “overfeeding” algae beyond the ecosystem’s capacity to regulate growth. This leads to elevated nutrient levels, mainly nitrogen and phosphorus, which disrupt
                  </p>
            </div>
    </FullpageSection>
  );
});

export default Algas;