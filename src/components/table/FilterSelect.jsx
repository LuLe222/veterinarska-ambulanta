// Padajući izbornik za filtriranje. Prva opcija (prazna vrijednost) znači "svi zapisi".
// options: [{ value, label }]
import { useId } from "react";

export default function FilterSelect({ label, value, onChange, options, allLabel = "Sve" }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
