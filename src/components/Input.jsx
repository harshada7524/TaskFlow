import { useId } from "react";

export default function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  disabled = false,
  required = false,
  name,
  ariaLabel
}) {
  const inputId = useId();

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="block mb-2 text-sm font-semibold text-ink"
      >
        {label}
      </label>

      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        className="w-full px-4 py-3 rounded-xl border border-line bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
      />
    </div>
  );
}