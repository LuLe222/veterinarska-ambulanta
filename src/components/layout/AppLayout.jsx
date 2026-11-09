// Zajednički raspored svih zaslona: zaglavlje, sadržaj trenutne rute (Outlet) i podnožje.
// "Preskoči na sadržaj" je prva poveznica na stranici kako korisnik tipkovnice ne bi
// svaki put prolazio kroz cijelu navigaciju.
import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader.jsx";

export default function AppLayout() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Preskoči na sadržaj
      </a>
      <AppHeader />
      <main id="main" className="container main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="app-footer">
        <div className="container">Veterinarska ambulanta · Tehnologije weba 2</div>
      </footer>
    </div>
  );
}
