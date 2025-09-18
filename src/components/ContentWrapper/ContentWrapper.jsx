import './ContentWrapper.css';

export default function WrapperContent({ size = "big", as: Tag = "div", children, className = " " }) {
  return (
    <Tag className={`content content--${size} ${className}`}>
      {children}
    </Tag>
  );
}