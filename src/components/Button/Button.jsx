import './Button.css';

export default function Button({ children, href, download, onClick, type = "button", className = "" }) {
  if (href) {
    return (
      <a 
        href={href} 
        download={download} 
        className={`btn ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`btn ${className}`}
    >
      {children}
    </button>
  );
}