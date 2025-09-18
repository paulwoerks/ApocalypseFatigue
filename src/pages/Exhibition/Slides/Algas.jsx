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
                  <h2>Harmful Algal Blooms</h2>
                </div>
                <div className="l-grid-item">
                  <p>
                    Harmful algal blooms (HABs) are often a consequence of eutrophication. In this process, microscopic algae such as cyanobacteria or dinoflagellates multiply excessively and disrupt the ecological balance. Some species also produce toxins that can pose serious risks to both animals and humans (National Oceanic and Atmospheric Administration). While natural factors like slow water circulation, high temperatures, or extreme weather events may encourage algal blooms, human activity is usually the main driver. Agricultural runoff, urban wastewater, and aquaculture introduce large amounts of nutrients such as nitrogen and phosphorus into water bodies. This “overfeeding” of cyanobacteria overwhelms the natural balance and leads to more frequent and intense HABs.The consequences affect entire ecosystems. During the day, aquatic plants produce oxygen through photosynthesis; at night, however, all organisms consume oxygen through respiration. When large amounts of microalgae grow and die, the decomposition of organic matter can severely reduce oxygen levels. Additionally, released hydrogen sulfide can react with any remaining oxygen, worsening the condition of hypoxia (oxygen deficiency). Fish and shellfish are particularly sensitive to low oxygen levels and often die as a result. Some algal species also release powerful toxins that can cause symptoms in humans, ranging from fatigue and skin irritation to, in severe cases, organ damage. These developments illustrate how sensitive aquatic systems are to nutrient stres, a condition that can be described as “ecological fatigue.” A promising countermeasure is the targeted cultivation of macroalgae. These larger algae absorb excess nutrients before harmful blooms can form, helping to stabilize ecosystems. In addition, they improve water quality, provide habitat for other species, and serve as an early warning system for ecological imbalances.
                  </p>
            </div>
    </FullpageSection>
  );
});

export default Algas;