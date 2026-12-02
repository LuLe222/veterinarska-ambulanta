// Jedno polje obrasca: oznaka, samo polje i poruka pogreške.
// Polje se prosljeđuje kao children u obliku funkcije (render prop): FormField mu daje id i
// aria-atribute, a pozivatelj bira vrstu polja (input, select, textarea...).
// Tako je oznaka uvijek povezana s poljem (htmlFor ↔ id), a čitač zaslona uz polje
// pročita i pogrešku (aria-describedby) te zna da je polje neispravno (aria-invalid).
import { useId } from "react";

export default function FormField({ label, error, hint, required = false, children }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`field${error ? " field--invalid" : ""}`}>
      <label className="field__label" htmlFor={id}>
        {label}
        {/* Zvjezdica je samo vizualna; čitaču zaslona obaveznost javlja atribut required. */}
        {required && (
          <span className="field__required" aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      {children({
        id,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}
