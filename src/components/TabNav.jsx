// Navigacija između ugniježđenih ruta jednog zaslona (npr. Pregledi / Vlasnik na detalju pacijenta).
// To su obične poveznice (svaka kartica ima svoju adresu), a NavLink označava aktivnu s aria-current.
// links: [{ to, label, end? }] — "end" znači da je poveznica aktivna samo na točno toj adresi.
import { NavLink } from "react-router-dom";

export default function TabNav({ label, links }) {
  return (
    <nav className="tab-nav" aria-label={label}>
      {links.map(({ to, label: text, end }) => (
        <NavLink key={to} to={to} end={end} className="tab-nav__link">
          {text}
        </NavLink>
      ))}
    </nav>
  );
}
