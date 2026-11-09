// Polje za pretragu s povezanom oznakom (label htmlFor ↔ input id).
import { useId } from "react";
import Icon from "../Icon.jsx";

export default function SearchField({ label, value, onChange, placeholder }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="search-input">
        <Icon name="search" size={18} />
        <input
          id={id}
          type="search"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
