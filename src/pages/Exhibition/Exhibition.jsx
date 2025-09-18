import { useSectionObserver } from '@/hooks/useSectionObserver.jsx';
import FullpageContainer from '@/components/Fullpage/FullpageContainer.jsx';
import FullpageSection from '@/components/Fullpage/FullpageSection.jsx';
import Sidecar from '@/components/Sidecar/Sidecar.jsx';
import DotNavigation from '@/components/Sidecar/DotNavigation.jsx';
import makeof_00 from '@/assets/makeof_00.webp';
import makeof_01 from '@/assets/makeof_01.webp';
import './Exhibition.css';

import Intro from './Slides/Intro';
import Credits from './Slides/Credits';
import Artist from './Slides/Artist';
import Narrative from './Slides/Narrative'
import Teaser from './Slides/Teaser';
import Corals from './Slides/Corals';
import Algas from './Slides/Algas';
import Bioluminescence from './Slides/Bioluminescence';
import Biomaterials from './Slides/Biomaterials';
import Process from './Slides/Process';
import Makeof from './Slides/Makeof';

export default function Projects() {
  const total = 11;
  const { current, sectionRefs } = useSectionObserver(total);

  return (
    <>
      <Sidecar>
        <DotNavigation total={total} current={current} />
      </Sidecar>
        <FullpageContainer className="exhibition">
          <Intro ref={(el) => (sectionRefs.current[0] = el)}/>
          <Credits ref={(el) => (sectionRefs.current[1] = el)}/>
          <Artist ref={(el) => (sectionRefs.current[2] = el)}/>
          <Narrative ref={(el) => (sectionRefs.current[3] = el)}/>
          <Teaser ref={(el) => (sectionRefs.current[4] = el)}/>
          <Corals ref={(el) => (sectionRefs.current[5] = el)}/>
          <Algas ref={(el) => (sectionRefs.current[6] = el)}/>
          <Bioluminescence ref={(el) => (sectionRefs.current[7] = el)}/>
          <Biomaterials ref={(el) => (sectionRefs.current[8] = el)}/>
          <Process ref={(el) => (sectionRefs.current[9] = el)}/>
          <Makeof ref={(el) => (sectionRefs.current[10] = el)}/>
          
        </FullpageContainer>
    </>
  );
}