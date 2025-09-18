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
                  <h2>Fatigue in Nature:</h2>
                  <h3>Bioluminescence of Aliivibrio Fischeri</h3>
                  <p>The bioluminescence of Aliivibrio fischeri is closely tied to the health and metabolic activity of the bacterial population. When the bacteria are in optimal conditions, with appropriate temperature, salinity, and pH, they are metabolically active, producing a strong, steady bioluminescent light. However, when exposed to environmental stressors or toxic substances, this light diminishes. This is caused due to toxic chemicals such as heavy metals, organic pollutants, detergents, and compounds expelled from microplastics which can inhibit enzymatic activity or disrupt cellular metabolism. Nutrient pollution, such as high nitrates and phosphates, can indirectly reduce bioluminescence by promoting algal blooms and altering water chemistry. Even shifts in temperature or pH beyond the bacteria’s tolerance can reduce their metabolic function, leading to dim or absent light.</p>
                </div>
                <div className="l-grid-item">
            </div>
    </FullpageSection>
  );
});

export default Bioluminescence;