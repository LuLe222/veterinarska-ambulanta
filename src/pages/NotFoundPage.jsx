// Obrada nepostojeće adrese (ruta "*"): prikazuje se unutar zajedničkog rasporeda,
// pa korisnik i dalje ima navigaciju.
import { Link, useLocation } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import Card from "../components/Card.jsx";

export default function NotFoundPage() {
  useDocumentTitle("Stranica ne postoji");
  const { pathname } = useLocation();

  return (
    <Card className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">Stranica ne postoji</h1>
      <p className="muted">
        Adresa <code>{pathname}</code> ne postoji u aplikaciji.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="button button--primary">
          Na početnu
        </Link>
        <Link to="/patients" className="button button--secondary">
          Popis pacijenata
        </Link>
      </div>
    </Card>
  );
}
