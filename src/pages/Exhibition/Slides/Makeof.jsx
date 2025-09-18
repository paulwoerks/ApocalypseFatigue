import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_11.webp";
import makeof_00 from '@/assets/makeof_00.webp';
import makeof_01 from '@/assets/makeof_01.webp';

const Makeof = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="makeof"
          size="big">

<div className="l-grid-item">
                <h2>The Making of Apocalypse Fatigue</h2>
                <p>The impacts of the climate catastrophe are enormous: floods, heatwaves, and mass extinction are threatening the foundations of our existence. Yet despite all the information and horrifying reports about the looming ecological collapse, the climate emergency seems to be a low priority in most people’s daily lives.
<br/><br/>
We are collectively experiencing apocalypse fatigue, a deep psychological and societal exhaustion that blinds us to the essential interconnections between human life and microorganisms. Apocalypse Fatigue explores the shared states of exhaustion between humans and nature in the Capitalocene.</p>
              </div>
              <div className="l-grid-item">
      
              </div>
<div className="l-grid--2">
                                <img src={makeof_00} className="l-grid-item--media"></img>
                                <img src={makeof_01} className="l-grid-item--media"></img>
                              </div>

    </FullpageSection>
  );
});

export default Makeof;