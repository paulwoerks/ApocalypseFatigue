import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_08.webp";

const Bioluminescence = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="bioluminescence"
          size="big">
<div className="l-grid-item">
                  <h2>Bioluminescence of Aliivibrio Fischeri</h2>
                  <p>Aliivibrio fischeri is a rod-shaped bacterium found globally in marine environments with bioluminescent properties. Its light reflects the health and metabolic activity of the population. Under optimal conditions it glows strongly; environmental stressors like chemicals or pollutants reduce luminescence. Due to this sensitivity, A. fischeri is widely used as a research organism and bioindicator of water quality.</p>
                </div>
                <div className="l-grid-item">
                  <h2>Bioluminescence of Dinoflagellates</h2>
                  <p>Dinoflagellates are unicellular eukaryotes in marine and freshwater ecosystems, often photosynthetic and serving as a food source. Some species are bioluminescent. Under favorable conditions, they can form algal blooms (“red tides”), and certain species release toxins that kill fish and affect the food chain. Human impacts like warming and pollution promote blooms, making dinoflagellates both stabilizers and potential drivers of ecological crises.</p>
            </div>
    </FullpageSection>
  );
});

export default Bioluminescence;