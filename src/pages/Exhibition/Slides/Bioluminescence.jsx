import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_08.webp";

const Bioluminescence = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="1"
          className="bioluminescence"
          size="big">
            <div className="l-grid--2">
              <h2>Bioluminescence</h2>
<div className="l-grid-item">
                  <h3>Aliivibrio Fischeri</h3>
                  <p>Aliivibrio fischeri is a rod-shaped bacterium found globally in marine environments and has bioluminescent properties. The bioluminescence of Aliivibrio fischeri is closely tied to the health and metabolic activity of the bacterial population. When the bacteria are in optimal conditions, with appropriate temperature, salinity, and pH, they are metabolically active, producing a strong, steady bioluminescent light. However, when exposed to environmental stressors such as toxic chemicals, heavy metals, and organic pollutants, this light diminishes. Due their sensitivity to environmental changes, A. fischeri is widely used as a research organism for studying microbial bioluminescence and as a bioindicator of water quality. Reductions in bioluminescence signal changes in temperature or other environmental deviations, making these bacteria effective detectors of water contamination.</p>
                </div>
                <div className="l-grid-item">
                  <h3>Dinoflagellates</h3>
                  <p>Dinoflagellates are unicellular eukaryotic organisms widely distributed in marine and freshwater ecosystems. Many species are photosynthetic and contribute significantly to primary production, while also serving as a food source for other organisms. Some dinoflagellates are also capable of bioluminescence. Under favorable conditions, they can reproduce rapidly, forming algal blooms often referred to as “red tides.” While not all blooms are toxic, certain species release potent toxins that can cause massive fish kills and contaminate the food chain, affecting humans as well. Anthropogenic factors such as rising sea temperatures, nutrient enrichment, and pollution promote the occurrence of these blooms and can severely disrupt ecological balance. As a result, dinoflagellates act both as key stabilizers of marine systems and, when proliferating excessively, as potential drivers of ecological crises.</p>
            </div>
            </div>
    </FullpageSection>
  );
});

export default Bioluminescence;