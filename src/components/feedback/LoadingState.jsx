// Stanje učitavanja. role="status" čitaču zaslona najavljuje promjenu bez prekidanja korisnika.
export default function LoadingState({ label = "Učitavanje podataka…" }) {
  return (
    <div className="state state--loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
