import "./Sidecar.css";

export default function Sidecar({ 
  position = "right", // "left" oder "right"
  offset = "0",    // Abstand zum Rand
  width = "25px",
  children 
}) {
  return (
    <div 
      className={`sidecar sidecar--${position}`} 
      style={{ width, [position]: offset }}
    >
      {children}
    </div>
  );
}