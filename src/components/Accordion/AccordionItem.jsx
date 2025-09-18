import "./Accordion.css";

export default function AccordionItem({ HeaderTag = "h3", ContentTag = "p", headline, content, isOpen = false, onToggle, index }) {
  const panelId = `accordion-panel-${index}`;
  const headerId = `accordion-header-${index}`;

  return (
    <div className={`accordion-item ${isOpen ? "open" : ""}`}>
      <button
        id={headerId}
        className="accordion-header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        < HeaderTag >{headline}</HeaderTag>
        <span className="accordion-icon">{isOpen ? "↑" : "↓"}</span>
      </button>
      <div
        id={panelId}
        className="accordion-body"
        role="region"
        aria-labelledby={headerId}
      >
        <ContentTag>
        {content}
        </ContentTag>
      </div>
    </div>
  );
}