import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_05.webp";

const Teaser = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="teaser"
          size="big">
        <div className="l-grid-item">
                  <h2>Apocalypse Fatigue</h2>
                          <p>
The film explores exhaustion shared by humans and nature in the Capitalocene, highlighting connections to algae, corals, and bacteria. Protagonist K suffers from chronic fatigue, overwhelmed by catastrophic news. Her condition evolves into hallucinations where she meets primordial organisms. She witnesses a coral expelling stressed algae, turning a vital symbiosis toxic, leading to bleaching and death. These visions mirror her own state: stress and overload harm both microbes and humans. Eventually, K enters surreal post-aquatic worlds shaped by symbiosis and care. Wearing algae-based costumes, she embodies kinship with nonhuman life, echoing Donna Haraway’s call for collaborative coexistence over exploitation.</p>
        </div>
        <div className="l-grid-item">
        </div>
    </FullpageSection>
  );
});

export default Teaser;