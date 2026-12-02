// Okvir za sadržaj s opcionalnim naslovom i radnjama. Sadržaj se prosljeđuje kao children,
// pa ista kartica može obuhvatiti tablicu, obrazac ili popis.
import { useId } from "react";

export default function Card({ title, actions, children, className = "" }) {
  const titleId = useId();
  return (
    <section className={`card ${className}`} aria-labelledby={title ? titleId : undefined}>
      {(title || actions) && (
        <header className="card__header">
          {title && (
            <h2 id={titleId} className="card__title">
              {title}
            </h2>
          )}
          {actions && <div className="card__actions">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
