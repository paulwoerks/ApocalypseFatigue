import { useEffect, useRef, useState } from "react";

export function useSectionObserver(totalSections) {
  const [current, setCurrent] = useState(0);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.indexOf(entry.target);
            if (index !== -1) setCurrent(index);
          }
        });
      },
      { threshold: 0.5 } // ab 50% sichtbar
    );

    sectionRefs.current.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sectionRefs.current.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, [totalSections]);

  return { current, sectionRefs };
}