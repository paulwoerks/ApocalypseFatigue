import './InputField.css';

export default function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  required = false,
  className = "",
  rows = 1,
}) {
  const isTextarea = rows > 1;
  const showPlaceholder = value === "" && placeholder !== "";

  return (
    <div className={`input-field ${className}`}>
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          placeholder={showPlaceholder ? placeholder : " "}
          required={required}
          rows={rows}
        />
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={showPlaceholder ? placeholder : " "}
          required={required}
        />
      )}
      <label htmlFor={name}>{label}</label>
    </div>
  );
}