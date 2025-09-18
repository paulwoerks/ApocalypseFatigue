import { useEffect, useRef, useState } from "react";
import "./CursorLight.css";

export default function CursorLight() {
  const [opacity, setOpacity] = useState(1);
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 }); // Start mittig
  const lightRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const updatePosition = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      if (lightRef.current) {
        lightRef.current.style.left = pos.current.x + "px";
        lightRef.current.style.top = pos.current.y + "px";
      }
      frameRef.current = requestAnimationFrame(animate);
    };

    // sowohl "pointermove" als auch "pointerdown" -> für Touch sofort sichtbar
    window.addEventListener("pointermove", updatePosition, { passive: true });
    window.addEventListener("pointerdown", updatePosition, { passive: true });

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", updatePosition);
      window.removeEventListener("pointerdown", updatePosition);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // Flackern am Anfang + random danach
  useEffect(() => {
    const flicker = () => {
      if (!lightRef.current) return;

      const times = Math.floor(Math.random() * 4) + 2;
      let delay = 0;

      for (let i = 0; i < times; i++) {
        delay += Math.random() * 200 + 50;
        setTimeout(() => setOpacity(0), delay);
        delay += Math.random() * 200 + 50;
        setTimeout(() => setOpacity(1), delay);
      }
    };

    flicker();
    const interval = setInterval(flicker, Math.random() * 3000 + 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={lightRef}
      className="cursor-light"
      style={{ opacity }}
    />
  );
}