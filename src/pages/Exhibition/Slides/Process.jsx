import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_10.webp";

const Process = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="process"
          size="big">
              <div className="l-grid-item">
              </div>
              <div className="l-grid-item">
                <h2>Bio Design in Practice</h2>
                <p>Eutrophication, the excessive accumulation of nutrients in water, leads to harmful algal blooms and oxygen-poor dead zones. Industrial agriculture and the fashion industry contribute to these hypoxic zones, highlighting the need for new sustainable fashion systems.
<br/><br/>
Since 2019, during her MA at the Royal College of Art, Bea Brücker has developed algae-based biomaterials, exploring how fashion can aid bioremediation and local production. Certain macroalgae absorb nitrogen and phosphorus, mitigating eutrophication. Brücker transforms them into compostable materials for handcrafted fashion prototypes, demonstrating climate-positive, post-capitalist biodesign with decentralized production.
</p>
              </div>
    </FullpageSection>
  );
});

export default Process;