import { useEffect, useRef } from "react";

export default function FullpageContainer({ children }) {
  const containerRef = useRef(null);
  const currentIndexRef = useRef(0);
  const isScrollingRef = useRef(false);
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current = Array.from(containerRef.current.children);

    // erste Section aktiv setzen
    sectionsRef.current.forEach((section, i) => {
      section.classList.toggle("active", i === 0);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            currentIndexRef.current = sectionsRef.current.indexOf(entry.target);
            sectionsRef.current.forEach((s, i) => s.classList.toggle("active", i === currentIndexRef.current));
          }
        });
      },
      { threshold: 0.5 } // 50% sichtbar = aktiv
    );

    sectionsRef.current.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index) => {
    if (isScrollingRef.current || !sectionsRef.current[index]) return;
    isScrollingRef.current = true;

    sectionsRef.current[index].scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      isScrollingRef.current = false;
    }, 700); // etwas länger als transition Dauer

  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (isScrollingRef.current) return;

    const curr = currentIndexRef.current;

    if (e.deltaY > 20 && curr < sectionsRef.current.length - 1) {
      scrollToSection(curr + 1);
    } else if (e.deltaY < -20 && curr > 0) {
      scrollToSection(curr - 1);
    }
  };

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return <div className="fullpage-container" ref={containerRef}>{children}</div>;
}