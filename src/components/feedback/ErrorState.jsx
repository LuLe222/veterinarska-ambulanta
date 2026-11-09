// Stanje pogreške: korisniku razumljiva poruka iz ApiError (tehnički detalji već su u konzoli,
// zapisao ih je http.js) i, ako je zadan, gumb za ponovni pokušaj.
import Icon from "../Icon.jsx";
import { ERROR_KIND } from "../../services/apiError.js";

const TITLES = {
  [ERROR_KIND.NETWORK]: "Nema veze s poslužiteljem",
  [ERROR_KIND.UNAUTHORIZED]: "Potrebna je prijava",
  [ERROR_KIND.NOT_FOUND]: "Zapis nije pronađen",
  [ERROR_KIND.SERVER]: "Pogreška na poslužitelju",
};

export default function ErrorState({ error, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <Icon name="alert" size={28} />
      <div>
        <p className="state__title">{TITLES[error?.kind] ?? "Došlo je do pogreške"}</p>
        <p>{error?.message ?? "Pokušajte ponovno."}</p>
        {onRetry && (
          <button type="button" className="button button--secondary" onClick={onRetry}>
            <Icon name="refresh" size={16} /> Pokušaj ponovno
          </button>
        )}
      </div>
    </div>
  );
}
