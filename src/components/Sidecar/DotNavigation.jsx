import "./DotNavigation.css";

export default function DotNavigation({ total, current, onNavigate }) {
  return (
    <div className="dot-nav">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          className={`dot ${current === i ? "active" : ""}`}
          onClick={() => onNavigate?.(i)}
        />
      ))}
    </div>
  );
}