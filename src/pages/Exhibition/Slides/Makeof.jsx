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
                <div className="l-grid--2">
                                <img src={makeof_00} className="l-grid-item--media"></img>
                                <img src={makeof_01} className="l-grid-item--media"></img>
                              </div>
                              </div>
              <div className="l-grid-item">
      
              </div>

    </FullpageSection>
  );
});

export default Makeof;