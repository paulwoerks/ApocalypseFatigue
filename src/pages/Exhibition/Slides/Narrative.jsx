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
                The impacts of the climate catastrophe are enormous: floods, heatwaves, and mass extinction are threatening the foundations of our existence. Yet despite all the information and horrifying reports about the looming ecological collapse, the climate emergency seems to be a low priority in most people’s daily lives.
                <br/><br/>
                We are collectively experiencing apocalypse fatigue, a deep psychological and societal exhaustion that blinds us to the essential interconnections between human life and microorganisms. Apocalypse Fatigue explores the shared states of exhaustion between humans and nature in the Capitalocene.
            </p>
        </div>
        <div className="l-grid-item l-grid-item--image">
            <img src={model} alt="Model inverted" />
        </div>
    </FullpageSection>
  );
});

export default Narrative;