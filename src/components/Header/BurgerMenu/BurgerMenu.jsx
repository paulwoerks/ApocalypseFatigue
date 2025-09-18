import './BurgerMenu.css';

export default function BurgerMenu({ isOpen = false, onClick }) {
  const handleClick = () => {
    if (onClick) onClick(!isOpen);
  };

  return (
    <button
      className={`burger ${isOpen ? "open" : ""}`}
      onClick={handleClick}
      aria-label="Toggle menu"
    >
      <span className="line top"></span>
      <span className="line bottom"></span>
    </button>
  );
}