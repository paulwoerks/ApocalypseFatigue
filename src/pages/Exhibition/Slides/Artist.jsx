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
        Bea Brücker is a designer, artist and researcher working with biodesign, sculpture, animation, fashion and costume. Her work explores the potential of bio' as a tool for social, political and ecological progress in response to the climate catastrophe, capitalism and social inequality. Since completing her MA at the Royal College of Art she has taught the Bio platform of the MA Fashion programme there and works as an educator in Germany and the U.K. She  regularly works on multidisciplinary projects, for example with researchers from the Fraunhofer Society, on theatre and film productions or on art installations.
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