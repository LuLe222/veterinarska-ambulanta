// Zaglavlje s nazivom ambulante, glavnom navigacijom i prijavom.
// NavLink sam dodaje aria-current="page" aktivnoj poveznici.
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import Icon from "../Icon.jsx";

// end: "Početna" je aktivna samo na "/", a ne na svakoj adresi koja počinje s "/".
const LINKS = [
  { to: "/", label: "Početna", end: true },
  { to: "/patients", label: "Pacijenti" },
  { to: "/owners", label: "Vlasnici" },
];

export default function AppHeader() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="app-header__inner container">
        <Link to="/" className="brand">
          <span className="brand__mark">
            <Icon name="paw" size={22} />
          </span>
          <span className="brand__text">
            Veterinarska <strong>ambulanta</strong>
          </span>
        </Link>
        <div className="app-header__end">
          <nav aria-label="Glavna navigacija">
            <ul className="nav-list">
              {LINKS.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink to={to} end={end} className="nav-link">
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          {isAuthenticated ? (
            <div className="header-user">
              <span className="header-user__name">{user?.name}</span>
              <button type="button" className="button button--secondary button--small" onClick={logout}>
                <Icon name="logout" size={16} />
                Odjava
              </button>
            </div>
          ) : (
            <Link to="/login" className="button button--primary button--small">
              <Icon name="login" size={16} />
              Prijava
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
