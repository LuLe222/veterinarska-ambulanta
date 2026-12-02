// Zaslon prijave. Provjera unosa radi se na klijentu prije slanja,
// a pogreška poslužitelja (npr. pogrešna lozinka) prikazuje se iznad obrasca.
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { validateLogin } from "../logic/loginValidation.js";
import { hasErrors, withoutError } from "../logic/validation.js";
import { REQUEST_STATUS } from "../logic/requestStatus.js";
import Card from "../components/Card.jsx";
import FormField from "../components/form/FormField.jsx";
import FormAlert from "../components/form/FormAlert.jsx";

const EMPTY_FORM = { email: "", password: "" };

export default function LoginPage() {
  useDocumentTitle("Prijava");
  const { user, isAuthenticated, status, error, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  // Pogreška poslužitelja prikazuje se samo nakon pokušaja na OVOM zaslonu,
  // a ne stara pogreška iz prethodnog posjeta.
  const [attempted, setAttempted] = useState(false);

  const submitting = status === REQUEST_STATUS.LOADING;
  // Nakon prijave korisnik se vraća tamo odakle je došao (ako je poslan na prijavu), inače na popis.
  const redirectTo = location.state?.from?.pathname ?? "/patients";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => withoutError(current, name));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Zaštita od dvostruke predaje: gumb je onemogućen, ali Enter u polju i dalje predaje obrazac.
    if (submitting) return;

    const found = validateLogin(values);
    setErrors(found);
    if (hasErrors(found)) return;

    setAttempted(true);
    const ok = await login(values);
    if (ok) navigate(redirectTo, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <Card className="auth-card">
        <h1 className="auth-card__title">Već ste prijavljeni</h1>
        <p className="muted">
          Prijavljeni ste kao <strong>{user?.name}</strong>.
        </p>
        <div className="form-actions">
          <Link to="/patients" className="button button--primary">
            Na popis pacijenata
          </Link>
          <button type="button" className="button button--secondary" onClick={logout}>
            Odjava
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="auth-card">
      <h1 className="auth-card__title">Prijava</h1>
      <p className="muted">Za unos, uređivanje i brisanje podataka potrebna je prijava.</p>

      {/* noValidate: isključuje ugrađene oblačiće preglednika; poruke prikazujemo sami, uz polje. */}
      <form className="form" onSubmit={handleSubmit} noValidate>
        {attempted && status === REQUEST_STATUS.FAILED && <FormAlert>{error?.message}</FormAlert>}

        <FormField label="E-adresa" error={errors.email} required>
          {(fieldProps) => (
            <input
              {...fieldProps}
              type="email"
              name="email"
              autoComplete="username"
              value={values.email}
              onChange={handleChange}
            />
          )}
        </FormField>

        <FormField label="Lozinka" error={errors.password} required>
          {(fieldProps) => (
            <input
              {...fieldProps}
              type="password"
              name="password"
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange}
            />
          )}
        </FormField>

        <div className="form-actions">
          <button type="submit" className="button button--primary" disabled={submitting}>
            {submitting ? "Prijava…" : "Prijavi se"}
          </button>
        </div>
      </form>
    </Card>
  );
}
