// Prazan rezultat: zahtjev je uspio, ali nema zapisa. Opcionalna radnja (npr. "Očisti filtre")
// prosljeđuje se kao children.
import Icon from "../Icon.jsx";

export default function EmptyState({ title, message, children }) {
  return (
    <div className="state state--empty" role="status">
      <Icon name="inbox" size={32} />
      <p className="state__title">{title}</p>
      {message && <p>{message}</p>}
      {children}
    </div>
  );
}
