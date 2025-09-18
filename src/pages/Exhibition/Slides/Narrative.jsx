import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_04.webp";
import model from '@/assets/model_inverted.webp';

import './Narrative.css'

const Narrative = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="narrative"
          size="big">
        <div className="l-grid-item">
            <h2>More than a narrative:<br/><span>Living with Microorganisms</span></h2>
                  <p>
                    In her first solo exhibition in Hamburg, artist and biodesigner Bea Brücker explores emotional and physical responses to the climate crisis. Apocalypse Fatigue / Exhaustion presents speculative scenarios where biological and digital worlds converge: fluorescent corals as last signs of life, microorganisms as emotional mirrors, algae-based materials, and more-than-human ideas as symbols of hope. The multimedia installation merges biodesign, film, photography, fashion, sculpture, and digital art. Clothing made from algae and bacteria functions as habitat. Brücker creates a multilayered dreamscape reflecting on coexistence in the Capitalocene, revealing entangled life and kinship with other species.
        </p>
        </div>
        <div className="l-grid-item--image">
            <img src={model} alt="Model inverted" />
        </div>
    </FullpageSection>
  );
});

export default Narrative;