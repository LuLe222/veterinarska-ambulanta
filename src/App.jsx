// Privremeni zaslon faze 1: provjerava vezu s API-jem preko servisnog sloja.
// U sljedećim fazama ovdje dolazi usmjerivač (rute).
import { useEffect, useState } from "react";
import { speciesService } from "./services/speciesService.js";

export default function App() {
  const [check, setCheck] = useState({ status: "loading", species: [], error: null });

  useEffect(() => {
    speciesService
      .getAll()
      .then((species) => setCheck({ status: "success", species, error: null }))
      .catch((error) => setCheck({ status: "error", species: [], error }));
  }, []);

  const { status, species, error } = check;

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Veterinarska ambulanta</h1>
      <p>Faza 1 — provjera servisnog sloja</p>
      {status === "loading" && <p>Povezivanje s poslužiteljem…</p>}
      {status === "error" && <p role="alert">{error.message}</p>}
      {status === "success" && (
        <p>
          Veza s API-jem radi. Vrste životinja: {species.map(({ name }) => name).join(", ")}.
        </p>
      )}
    </main>
  );
}
