import { useState } from "react";
import "./Accordion.css";

export default function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index)); // schließen/öffnen
  };

  return (
    <div className="accordion">
      {Array.isArray(children)
        ? children.map((child, i) =>
            child
              ? { ...child, props: { ...child.props, isOpen: openIndex === i, onToggle: () => handleToggle(i), index: i } }
              : null
          )
        : children}
    </div>
  );
}