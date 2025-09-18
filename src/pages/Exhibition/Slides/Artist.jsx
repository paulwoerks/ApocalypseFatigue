import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import bg from "@/assets/BG_03.webp";
import bea_working from '@/assets/bea_working.webp';
import Button from '@/components/Button/Button.jsx';

import './Artist.css'

const Artist = forwardRef((props, ref) => {
  return (
    <FullpageSection 
    ref={ref}
          backgroundImage={bg}
          gridSize="2"
          className="artist"
          size="big">
  <div className="l-grid-item">
        <h2>Bea Brücker:<br/><span>About the Artist</span></h2>
        <p>
        Bea Brücker (born in Hamburg) is a biodesigner and artist working across fashion, sculpture, film, and installation. Her practice combines living organisms, digital media, and performance to critically explore the relationship between humans, nature, and capitalism in the face of ecological crisis. Using algae, bacteria, and mycelium, she develops new compostable biomaterials and envisions post-capitalist futures in which humans and nature exist in symbiosis.
<br/><br/>
After completing her Master’s degree at the Royal College of Art in London (2021), she taught on the MA Fashion programme’s Bio platform and now teaches in Germany and the UK. She regularly engages in interdisciplinary collaborations with research institutions, theatre and film productions, and within the arts.
<br/><br/>
Her work has been shown internationally, including at the Future Forum in New York, the Tsinghua International Conference on Art & Design in Beijing, Fashionclash Festival in Maastricht, Berlin Fashion Week, and the Grassi Museum in Leipzig.
        </p>
        <br/>
        <Button href="https://www.beabruecker.com/about">learn more →</Button>
    </div>
    <div className="l-grid-item l-grid-item--image">
  <img src={bea_working} alt="Bea Working" />
</div>
</FullpageSection>
  );
});

export default Artist;