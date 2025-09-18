import { forwardRef } from "react";
import ContentWrapper from '@/components/ContentWrapper/ContentWrapper.jsx'
import "./FullpageSection.css";

const FullpageSection = forwardRef(
  ({ children, background, backgroundImage, size = "big", gridSize ="1", className = ""}, ref) => {
    const style = {
      ...(background && { background }),
      ...(backgroundImage && {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }),
    };

    return (
      <section ref={ref} className={`fullpage-section ${className}`} style={style}>
        <ContentWrapper size={size} className={`l-grid--${gridSize}`}>
        {children}
        </ContentWrapper>
      </section>
    );
  }
);

export default FullpageSection;