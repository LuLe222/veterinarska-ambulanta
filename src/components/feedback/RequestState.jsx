// Prikaz pet stanja zahtjeva na jednom mjestu:
// mirovanje, učitavanje, pogreška, prazan rezultat i uspjeh (children).
// Prazan rezultat je uspješan odgovor bez zapisa i prikazuje se drugačije od pogreške.
import { REQUEST_STATUS } from "../../logic/requestStatus.js";
import LoadingState from "./LoadingState.jsx";
import ErrorState from "./ErrorState.jsx";

export default function RequestState({ status, error, onRetry, isEmpty = false, empty = null, loadingLabel, children }) {
  switch (status) {
    case REQUEST_STATUS.IDLE:
      return (
        <p className="state state--idle" role="status">
          Priprema podataka…
        </p>
      );
    case REQUEST_STATUS.LOADING:
      return <LoadingState label={loadingLabel} />;
    case REQUEST_STATUS.FAILED:
      return <ErrorState error={error} onRetry={onRetry} />;
    default:
      return isEmpty ? empty : children;
  }
}
