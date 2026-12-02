// Zaglavlje s nazivom ambulante i glavnom navigacijom.
// NavLink sam dodaje aria-current="page" aktivnoj poveznici.
import { Link, NavLink } from "react-router-dom";
import Icon from "../Icon.jsx";

// end: "Početna" je aktivna samo na "/", a ne na svakoj adresi koja počinje s "/".
const LINKS = [
  { to: "/", label: "Početna", end: true },
  { to: "/patients", label: "Pacijenti" },
  { to: "/owners", label: "Vlasnici" },
];

export default function AppHeader() {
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
      </div>
    </header>
  );
}
